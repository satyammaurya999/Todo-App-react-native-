import { TouchableOpacity, View, TextInput, Text, StyleSheet, FlatList } from "react-native";
import React, { useState } from "react";

const TodoList: React.FC = () => {
  const [text, setText] = useState("");
  const [todos, setTodos] = useState<string[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const handleAddTodo = () => {
    if (text.trim() === "") return;

    if (editIndex !== null) {
      const updated = [...todos];
      updated[editIndex] = text;
      setTodos(updated);
      setEditIndex(null);
    } else {
      setTodos([...todos, text]);
    }
    setText("");
  };

  const handleDelete = (index: number) => {
    const updated = todos.filter((_, i) => i !== index);
    setTodos(updated);
  };

  const handleEdit = (index: number) => {
    setText(todos[index]);
    setEditIndex(index);
  };

  return (
    <View style={{ padding: 20 }}>

      <View style={styles.container}>
        <TextInput
          value={text}
          onChangeText={setText}
          style={styles.Textinput}
          placeholder="Add a new Todo..."
        />

        <TouchableOpacity style={styles.button} onPress={handleAddTodo}>
          <Text style={styles.buttonText}>{editIndex !== null ? "UPDATE" : "ADD"}</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={todos}
        renderItem={({ item, index }) => (
          <TouchableOpacity style={styles.todoItem}>
            <Text style={styles.todoText}>{item}</Text>

            <View style={{ flexDirection: "row" }}>
              <TouchableOpacity
                onPress={() => handleEdit(index)}
                style={[styles.actionBtn, { backgroundColor: "orange" }]}
              >
                <Text style={{ color: "#fff" }}>Edit</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => handleDelete(index)}
                style={[styles.actionBtn, { backgroundColor: "red" }]}
              >
                <Text style={{ color: "#fff" }}>Delete</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginBottom: 20,
    alignItems: "center",
  },
  Textinput: {
    borderWidth: 1,
    flex: 1,
    borderColor: "#cccccc",
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginRight: 10,
  },
  button: {
    backgroundColor: "black",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  todoItem: {
    padding: 10,
    backgroundColor: "#eee",
    marginBottom: 10,
    borderRadius: 5,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  todoText: {
    fontSize: 16,
  },
  actionBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginLeft: 5,
    borderRadius: 5,
  },
});

export default TodoList;
