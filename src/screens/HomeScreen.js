import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useExpenses } from "../../ExpenseContext"; 

export default function HomeScreen({ navigation }) {
  const { expenses } = useExpenses();
  const monthlyBudget = 1000.0;

  // Total i shpenzimeve
  const totalExpenses = expenses.reduce((sum, item) => sum + Number(item.amount), 0);
  const expensesRemaining = monthlyBudget - totalExpenses;

  // Kategoritë dhe ngjyrat për chart
  const categories = ["Food", "Transport", "Entertainment", "Shopping", "Bills"];
  const categoryColors = {
    Food: "#FF6B6B",
    Transport: "#4ECDC4",
    Entertainment: "#556270",
    Shopping: "#C7F464",
    Bills: "#FFA500",
  };

  // Llogarit totalin për secilën kategori dhe përqindjen e saj
  const categoryTotals = categories.map(cat => {
    const total = expenses
      .filter(item => item.category === cat)
      .reduce((sum, item) => sum + Number(item.amount), 0);

    const percentage = totalExpenses > 0 ? (total / totalExpenses) * 100 : 0;
    return { category: cat, total, percentage };
  });

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.header}>💵 Expense Manager</Text>

        {/* Summary Card */}
        <View style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Monthly Spending Limit</Text>
          <Text style={styles.totalAmount}>
            ${expensesRemaining.toFixed(2)}
            <Text style={styles.ofTotal}> / ${monthlyBudget.toFixed(2)}</Text>
          </Text>
          <View style={styles.divider} />
          <Text style={styles.detailsText}>Total Expenses: ${totalExpenses.toFixed(2)}</Text>
        </View>

        {/* Bar chart per kategori */}
        <View style={{ width: "100%", marginVertical: 20 }}>
          <Text style={{ fontSize: 18, fontWeight: "700", marginBottom: 15 }}>Spending by Category</Text>
          {categoryTotals.map(cat => (
            <View key={cat.category} style={{ marginBottom: 18 }}>
              <Text style={{ marginBottom: 6, fontWeight: "600", fontSize: 14 }}>
                {cat.category}: ${cat.total.toFixed(2)} ({cat.percentage.toFixed(1)}%)
              </Text>
              <View style={{ height: 28, backgroundColor: "#eee", borderRadius: 14, overflow: "hidden" }}>
                <View
                  style={{
                    width: `${cat.percentage}%`,
                    height: "100%",
                    backgroundColor: categoryColors[cat.category],
                    borderRadius: 14,
                    justifyContent: 'center',
                    alignItems: 'flex-end',
                    paddingRight: 8
                  }}
                >
                  {cat.percentage > 5 && (
                    <Text style={{ color: "#fff", fontWeight: "700", fontSize: 12 }}>
                      {cat.percentage.toFixed(0)}%
                    </Text>
                  )}
                </View>
              </View>
            </View>
          ))}

          {/* Legend */}
          <View style={{ flexDirection: "row", flexWrap: "wrap", marginTop: 12 }}>
            {categories.map(cat => (
              <View key={cat} style={{ flexDirection: "row", alignItems: "center", marginRight: 18, marginBottom: 6 }}>
                <View style={{ width: 16, height: 16, backgroundColor: categoryColors[cat], borderRadius: 3, marginRight: 6 }} />
                <Text style={{ fontSize: 12, fontWeight: "600", color: "#333" }}>{cat}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttonWrapper}>
          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={() => navigation.navigate("AddExpense")}
          >
            <Text style={styles.buttonText}>➕ Add New Expense</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.navigationCard}
            onPress={() => navigation.navigate("ExpenseList")}
          >
            <View style={styles.iconContainer}>
              <Text style={styles.cardIcon}>📜</Text>
            </View>
            <View style={styles.cardDetails}>
              <Text style={styles.cardTitle}>View Transactions</Text>
              <Text style={styles.cardSubtitle}>See all records and filtering options.</Text>
            </View>
            <Text style={styles.cardArrow}>→</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Stilet mbeten po ato
const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFFFFF" },
  container: { alignItems: "center", padding: 20 },
  header: { fontSize: 28, fontWeight: "800", marginBottom: 20, color: "#003366" },
  summaryCard: {
    width: "100%", padding: 25, borderRadius: 15, marginBottom: 20,
    backgroundColor: "#E0F7FA", borderLeftWidth: 5, borderLeftColor: "#00BCD4",
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, elevation: 5,
  },
  summaryTitle: { fontSize: 16, fontWeight: "600", color: "#333", marginBottom: 10 },
  totalAmount: { fontSize: 36, fontWeight: "bold", color: "#0097A7", marginBottom: 10 },
  ofTotal: { fontSize: 16, fontWeight: "600", color: "#666" },
  divider: { height: 1, backgroundColor: "#CCCCCC", marginVertical: 15 },
  detailsText: { fontSize: 14, color: "#333" },

  buttonWrapper: { width: "100%", alignItems: "center" },
  button: { width: "100%", padding: 18, borderRadius: 10, marginVertical: 8, alignItems: "center" },
  primaryButton: {
    backgroundColor: "#0097A7",
    shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 5, elevation: 6,
    marginBottom: 20,
  },
  buttonText: { color: "#FFFFFF", fontSize: 17, fontWeight: "700" },

  navigationCard: {
    width: "100%", padding: 15, borderRadius: 10, marginTop: 10,
    backgroundColor: "#F5F5F5",
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  iconContainer: { padding: 10, backgroundColor: '#FFFFFF', borderRadius: 8, marginRight: 15 },
  cardIcon: { fontSize: 24 },
  cardDetails: { flex: 1 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#003366' },
  cardSubtitle: { fontSize: 12, color: '#666', marginTop: 2 },
  cardArrow: { fontSize: 20, color: '#0097A7', fontWeight: 'bold' },
});
