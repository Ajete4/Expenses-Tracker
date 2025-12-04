import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { Swipeable } from "react-native-gesture-handler";
import { useExpenses } from "../../ExpenseContext";

export default function ExpenseItem({ item }) {
  const { deleteExpense } = useExpenses();

  const rightSwipe = () => (
    <TouchableOpacity
      style={styles.deleteBox}
      onPress={() => deleteExpense(item.id)}
    >
      <Text style={styles.deleteText}>Delete</Text>
    </TouchableOpacity>
  );

  const categoryColor = {
    Food: "#FFDDC1",
    Transport: "#C1DFFF",
    Entertainment: "#EAC1FF",
    Shopping: "#FFF0AA",
    Bills: "#FFD1D1",
  };

  return (
    <Swipeable renderRightActions={rightSwipe}>
      <View
        style={[
          styles.container,
          { backgroundColor: categoryColor[item.category] || "#eee" },
        ]}
      >
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.amount}>${item.amount.toFixed(2)}</Text>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>
    </Swipeable>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 15,
    borderRadius: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
  },
  title: { fontSize: 16, fontWeight: "bold" },
  amount: { fontSize: 16, fontWeight: "bold", marginVertical: 3 },
  category: { fontSize: 14, opacity: 0.7 },
  date: { fontSize: 12, opacity: 0.6 },
  deleteBox: {
    backgroundColor: "red",
    justifyContent: "center",
    alignItems: "center",
    width: 80,
    borderRadius: 12,
    marginVertical: 8,
  },
  deleteText: {
    color: "white",
    fontWeight: "bold",
  },
});

