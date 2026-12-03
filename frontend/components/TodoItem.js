import { StyleSheet, Text, View, Pressable } from "react-native";

export default function TodoItem({item, onToggle, onDelete}){
    const styles = StyleSheet.create({
        container : {flexDirection: 'row', alignItems: 'center', paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: '#E0DEFF'},

        checkbox : {borderRadius: 6, borderWidth: 2, borderColor: '#6C63FF', alignItems: 'center', justifyContent: 'center' , height : 24, width : 24},
        checkboxChecked: { backgroundColor: '#6C63FF' },

        title : {flex: 1, marginLeft: 12, fontSize: 16, fontWeight: '600', color: '#1E293B'},
        titleStriked : {textDecorationLine: 'line-through', color: '#9CA3AF'},

        delete_button : {flex : 1, colour : "#d60d0d"}
    })

    return <View style={styles.container}>
                <Pressable style={[styles.checkbox, item.completed && styles.checkboxChecked]} onPress={() => onToggle(item._id, item.completed)}>
                    { item.completed && <Text style={{ color: '#fff', fontWeight: 'bold' }}>✓</Text> }
                </Pressable>

                <Text style={[styles.title, item.completed && styles.titleStriked]}> {item.title} </Text>
                <Pressable onPress={() => onDelete(item._id)}> 
                    <Text>✕</Text>
                </Pressable>

           </View>
}