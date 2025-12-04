import { StatusBar } from "expo-status-bar";
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { ExpenseProvider } from './ExpenseContext';

import HomeScreen from "./src/screens/HomeScreen";
import AddExpenseScreen from "./src/screens/AddExpenseScreen";
import ExpenseListScreen from "./src/screens/ExpenseListScreen";   // ⬅ SHTUAR

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <ExpenseProvider>
      {/* StatusBar e expo, auto ndryshon sipas light/dark mode */}
      <StatusBar style="light" backgroundColor="#649be3ff" />
      
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Home"
          screenOptions={{
            headerStyle: { backgroundColor: "#649be3ff" },
            headerTintColor: "#fff",
            headerTitleStyle: { fontWeight: "bold" },
            headerBackTitleVisible: false, 
            animation: "slide_from_right",  
          }}
        >
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ title: "My Expenses" }}
          />

          <Stack.Screen 
            name="AddExpense" 
            component={AddExpenseScreen} 
            options={{ title: "Add New Expense" }}
          />

          <Stack.Screen
            name="ExpenseList"                     
            component={ExpenseListScreen}          
            options={{ title: "All Expenses" }}    
          />
        </Stack.Navigator>
      </NavigationContainer>
    </ExpenseProvider>
  );
}
