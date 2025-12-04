import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
  Button
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { useExpenses } from "../../ExpenseContext";
import ExpenseItem from "../components/ExpenseItem";

export default function ExpenseListScreen() {
  const { expenses, updateExpense } = useExpenses();

  const [activeCategory, setActiveCategory] = useState("All");
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);

  const categories = ["All", "Food", "Transport", "Entertainment", "Shopping", "Bills"];
  const categoryColors = {
    Food: "#FF6B6B",
    Transport: "#4ECDC4",
    Entertainment: "#556270",
    Shopping: "#C7F464",
    Bills: "#FFA500",
  };

  const filteredExpenses =
    activeCategory === "All"
      ? expenses
      : expenses.filter((item) => item.category === activeCategory);

  const total = filteredExpenses.reduce((sum, item) => sum + item.amount, 0);

  const openEditModal = (item) => {
    setEditingExpense(item);
    setEditModalVisible(true);
  };

  const saveEdit = () => {
    if (
      editingExpense.title &&
      editingExpense.amount &&
      editingExpense.category &&
      editingExpense.date
    ) {
      updateExpense(editingExpense);
      setEditModalVisible(false);
      setEditingExpense(null);
    } else {
      alert("Please fill all fields!");
    }
  };

  return (
    <View style={styles.container}>
      {/* Category Selector */}
      <View style={styles.categoryRow}>
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.categoryButton,
              {
                backgroundColor:
                  cat === activeCategory
                    ? "#6200EE"
                    : catColors(cat, categoryColors),
              },
            ]}
            onPress={() => setActiveCategory(cat)}
          >
            <Text style={{ color: cat === activeCategory ? "#fff" : "#333", fontWeight: "600" }}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.header}>
        Showing: {activeCategory} ({filteredExpenses.length})
      </Text>

      {/* Expense List */}
      <FlatList
        data={filteredExpenses}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => openEditModal(item)}>
            <ExpenseItem
              item={item}
              color={categoryColors[item.category]}
            />
          </TouchableOpacity>
        )}
      />

      {/* Total */}
      <View style={styles.totalBox}>
        <Text style={styles.totalText}>Total: ${total.toFixed(2)}</Text>
      </View>

      {/* Edit Modal */}
      <Modal visible={editModalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalHeader}>Edit Expense</Text>

            <TextInput
              style={styles.input}
              placeholder="Title"
              value={editingExpense?.title}
              onChangeText={(text) => setEditingExpense({ ...editingExpense, title: text })}
            />

            <TextInput
              style={styles.input}
              placeholder="Amount"
              keyboardType="numeric"
              value={editingExpense?.amount.toString()}
              onChangeText={(text) => setEditingExpense({ ...editingExpense, amount: parseFloat(text) })}
            />

            <Picker
              selectedValue={editingExpense?.category}
              onValueChange={(value) => setEditingExpense({ ...editingExpense, category: value })}
              style={styles.picker}
            >
              {categories
                .filter(c => c !== "All")
                .map(c => (
                  <Picker.Item key={c} label={c} value={c} />
                ))}
            </Picker>

            <TextInput
              style={styles.input}
              placeholder="Date (YYYY-MM-DD)"
              value={editingExpense?.date}
              onChangeText={(text) => setEditingExpense({ ...editingExpense, date: text })}
            />

            <View style={{ flexDirection: "row", justifyContent: "space-around", marginTop: 15 }}>
              <Button title="Cancel" onPress={() => setEditModalVisible(false)} />
              <Button title="Save" onPress={saveEdit} />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

// Helper function for lighter button colors
const catColors = (cat, colors) => {
  return cat === "All" ? "#eee" : colors[cat] + "33"; // Add opacity for unselected
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f4f4f4" },
  categoryRow: { flexDirection: "row", justifyContent: "space-around", marginVertical: 10 },
  categoryButton: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 20 },
  header: { fontSize: 18, fontWeight: "600", margin: 15, color: "#333" },
  totalBox: { padding: 15, backgroundColor: "#fff", borderTopWidth: 1, borderColor: "#ddd" },
  totalText: { fontSize: 20, fontWeight: "bold", textAlign: "center" },
  modalContainer: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "rgba(0,0,0,0.5)" },
  modalContent: { width: "90%", backgroundColor: "#fff", padding: 20, borderRadius: 12 },
  modalHeader: { fontSize: 20, fontWeight: "bold", marginBottom: 15 },
  input: { backgroundColor: "#f4f4f4", padding: 10, borderRadius: 8, marginBottom: 10 },
  picker: { backgroundColor: "#f4f4f4", borderRadius: 8, marginBottom: 10 },
});
