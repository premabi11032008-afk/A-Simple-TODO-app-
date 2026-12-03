import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Pressable, TextInput, FlatList } from 'react-native';
import TodoItem from "./components/TodoItem"

const API_URL = "http://localhost:5008/todos"
const header = { "Content-Type": "application/json" } 

export default function App() {
  const [todo, setTodo] = useState([])
  const [title, setTitle] = useState("")

  const load_todo = async () => {
      const res = await fetch(API_URL);
      const data = await res.json();

      if (data?.success) setTodo(data.documents);
    }

  const addTodo = async () => {
    if (!title.trim()) return;

    const res = await fetch(API_URL, {method : "POST", headers : header, body : JSON.stringify({ title })});
    const data = await res.json();

    if (data?.success){
      setTodo([...todo, data.document])
      setTitle("")
    }
  }

  const toggleTodo = async ( itemID, completed )=> {

    const res = await fetch(`${API_URL}/${itemID}`, {method : "PATCH", headers : header, body : JSON.stringify({ completed: !completed })});
    const data = await res.json();

    if (data?.success) load_todo();
  }

  const deleteTodo = async ( itemID )=> {

    const res = await fetch(`${API_URL}/${itemID}`, {method : "DELETE" });
    const data = await res.json();

    if (data?.success) load_todo();
  }

  useEffect(() => {load_todo();}, [])

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>My To Do App </Text>

      <View style={styles.inputRow}>
        <TextInput placeholder = 'add a Todo'  value = {title} onChangeText = {setTitle} style={styles.input} placeholderTextColor="#6e6f75"></TextInput>
        <Pressable onPress={addTodo} style={styles.addBtn}>
          <Text style={styles.addBtnText}> Add </Text>
        </Pressable>
      </View>

      <FlatList data={todo} keyExtractor={(item) => item._id} renderItem={({ item }) => { return <TodoItem item={item} onToggle={toggleTodo} onDelete={deleteTodo}></TodoItem> }}> </FlatList>
      <StatusBar style="auto" />
    </View>
  );
}



const styles = StyleSheet.create({
  heading: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, color: '#1E293B' },
  inputRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  input: { flex: 1, backgroundColor: '#fff', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: '#CBD5E1' },
  addBtn: { backgroundColor: '#3B82F6', paddingHorizontal: 18, justifyContent: 'center', borderRadius: 10 },
  addBtnText: { color: '#fff', fontWeight: 'bold' },
  todoCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 10 },
  container : { flex: 1,padding : 100, width: 300 , alignContent : "center"}
});
