import { StatusBar } from 'expo-status-bar';
import { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Pressable, TextInput, FlatList } from 'react-native';
import TodoItem from "./components/TodoItem"

const API_URL = "http://localhost:5008/todos"
const AUTH_URL = "http://localhost:5008/auth"
const header = { "Content-Type": "application/json" } 

export default function App() {
  const [todo, setTodo] = useState([]);
  const [title, setTitle] = useState("");

  const [isLoggedIn, setisLoggedIn] = useState(false);
  const [isRegister, setisRegister] = useState(false);
  const [authError, setauthError] = useState("");

  const [username, setusername] = useState("");
  const [password, setpassword] = useState("");

  const fetchwithAuth = async (url, options = {}) => {
      let res = await fetch(url, { ...options, credentials: "include" })

      if (res.status === 401 ){
        const refreshRes = await fetch(AUTH_URL + "/refresh", { method: "POST", credentials: "include" });
        if (!refreshRes.ok){
          setisLoggedIn(false);
          setTodo([]);
        }

        res = await fetch(url, { ...options, credentials: "include" });
        return res
      }

      return res
    }

  const load_todo = async () => {
      const res = await fetchwithAuth(API_URL, { credentials: "include" });
      const data = await res.json();

      if (data?.success){ setTodo(data.documents); setisLoggedIn(true);}
    }

  const addTodo = async () => {
    if (!title.trim()) return;

    const res = await fetchwithAuth(API_URL, {method : "POST", headers : header, body : JSON.stringify({ title }), credentials: "include" });
    const data = await res.json();

    if (data?.success){
      setTodo([...todo, data.document])
      setTitle("")
    }
  }

  const toggleTodo = async ( itemID, completed )=> {

    const res = await fetchwithAuth(`${API_URL}/${itemID}`, {method : "PATCH", headers : header, body : JSON.stringify({ completed: !completed }), credentials: "include"});
    const data = await res.json();

    if (data?.success) load_todo();
  }

  const deleteTodo = async ( itemID )=> {

    const res = await fetchwithAuth(`${API_URL}/${itemID}`, {method : "DELETE" , credentials: "include"});
    const data = await res.json();

    if (data?.success) load_todo();
  }

  const handleAuth = async () => {
    const path = isRegister ? "/register" : "/login";
    const res = await fetch(AUTH_URL + path, { method: "POST", headers: header, credentials: "include", body: JSON.stringify({ UserName: username, Password: password }) });
    const data = await res.json();

    if (!data?.success) {setauthError(data?.error || "Failed") }
    if (data?.success){
      setauthError(""); setusername(""); setpassword("");

      if (isRegister){
        setisRegister(false);
        return ; }
      
      load_todo();

    }
  }

  const handlelogout = async () => {
    await fetch(AUTH_URL + "/logout", { method: "POST", credentials: "include" });
    setisLoggedIn(false);
    setTodo([]);

  }

  useEffect(() => {load_todo();}, [])

  if (!isLoggedIn){
    return (
      <View style = {styles.container}>
        <Text style={styles.heading}>{isRegister ? "Register" : "Login"}</Text>

        <View style={styles.inputRow}>
          <Text>User Name : </Text>
          <TextInput placeholder='Enter your Username' style={styles.input} placeholderTextColor="#6e6f75" value={username} onChangeText={setusername}></TextInput>
        </View>

        <View style={styles.inputRow}>
          <Text>Password : </Text>
          <TextInput placeholder='Enter your password' style={styles.input} placeholderTextColor="#6e6f75" secureTextEntry value={password} onChangeText={setpassword}></TextInput>
        </View>

        <Text style={{color : "red"}}>{authError}</Text>

        <Pressable onPress={handleAuth} style={styles.addBtn}>
          <Text style={styles.addBtnText}> Submit </Text>
        </Pressable>

        <Pressable onPress={ () => {setisRegister(!isRegister)} } >
          <Text style={{color : "#000"}}> {isRegister ? "Have a Account ? Login" : "Need a Account ? Register"} </Text>
        </Pressable>

      </View>
    )
  }

  return (
    <View style={styles.container}>
      <Pressable onPress={handlelogout}>
        <Text> Logout </Text>
      </Pressable>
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
