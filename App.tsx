import { View,Text } from "react-native";
import { StyleSheet } from "react-native";
import TodoList from "./src/Components/TodoList";
import { useState } from "react";

function App() {

  return (  
    <View style={styles.container}>
      <Text style={styles.HeaderText}>TODO APP</Text>
      <TodoList/>

    </View>

  );
}
const styles=StyleSheet.create({
  container:{
    flex:1,
    padding:20,
  },
  HeaderText:{
    fontSize:24,
    fontWeight:'bold',
    textAlign:'center',
    padding:20,
  }

});

export default App;