import React, { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

// 1. Create Context
const ExpenseContext = createContext();

// 2. Provider Component
export const ExpenseProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Load expenses from AsyncStorage on mount
  useEffect(() => {
    const loadExpenses = async () => {
      try {
        const storedExpenses = await AsyncStorage.getItem("expenses");
        if (storedExpenses) setExpenses(JSON.parse(storedExpenses));
      } catch (error) {
        console.log("Failed to load expenses:", error);
      }
    };
    loadExpenses();
  }, []);

  // Save expenses helper
  const saveExpenses = async (newExpenses) => {
    setExpenses(newExpenses);
    try {
      await AsyncStorage.setItem("expenses", JSON.stringify(newExpenses));
    } catch (error) {
      console.log("Failed to save expenses:", error);
    }
  };

  // Add Expense
  const addExpense = (expense) => {
    const newExpenses = [
      ...expenses,
      { ...expense, id: Date.now().toString() },
    ];
    saveExpenses(newExpenses);
  };

  // Delete Expense
  const deleteExpense = (id) => {
    const newExpenses = expenses.filter((item) => item.id !== id);
    saveExpenses(newExpenses);
  };

  // Update Expense
  const updateExpense = (updated) => {
    const newExpenses = expenses.map((item) =>
      item.id === updated.id ? updated : item
    );
    saveExpenses(newExpenses);
  };

  return (
    <ExpenseContext.Provider
      value={{
        expenses,
        addExpense,
        deleteExpense,
        updateExpense,
        selectedCategory,
        setSelectedCategory,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

// Custom Hook
export const useExpenses = () => useContext(ExpenseContext);
