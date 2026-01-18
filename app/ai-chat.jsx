import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// --- THE DATA WITH AI COMBOS ---
const RESTAURANTS = [
  {
    name: 'Burger King',
    // THIS IS THE AI COMBO YOU WANTED
    aiCombo: { 
      title: "The Lean Builder Combo",
      items: ["Whopper Jr. (No Mayo)", "Value Fries", "Diet Coke"],
      reason: "Optimizes protein-to-carb ratio while keeping fat low.",
      totalCals: 550, 
      totalProtein: "16g",
      matchScore: "98%" 
    },
    menu: [
      { id: 'bk1', name: 'Whopper', cals: 660, protein: '28g' },
      { id: 'bk2', name: 'Whopper Jr.', cals: 310, protein: '13g' },
      { id: 'bk3', name: 'Chicken Fries (9pc)', cals: 390, protein: '15g' },
      { id: 'bk4', name: 'Original Chicken Sandwich', cals: 660, protein: '28g' },
      { id: 'bk5', name: 'Medium Fries', cals: 380, protein: '5g' },
      { id: 'bk6', name: 'Onion Rings (Med)', cals: 410, protein: '4g' },
      { id: 'bk7', name: 'Oreo Shake', cals: 720, protein: '12g' },
    ]
  },
  {
    name: 'Taco Bell',
    aiCombo: { 
      title: "High Volume Cut Combo",
      items: ["Power Bowl (Chicken)", "Black Beans", "Baja Blast Zero"],
      reason: "Maximum volume food for minimal calories. High fiber.",
      totalCals: 520, 
      totalProtein: "32g",
      matchScore: "95%"
    },
    menu: [
      { id: 'tb1', name: 'Crunchy Taco', cals: 170, protein: '8g' },
      { id: 'tb2', name: 'Chicken Quesadilla', cals: 510, protein: '27g' },
      { id: 'tb3', name: 'Bean Burrito', cals: 350, protein: '13g' },
      { id: 'tb4', name: 'Beefy 5-Layer Burrito', cals: 490, protein: '18g' },
      { id: 'tb5', name: 'Nachos BellGrande', cals: 740, protein: '16g' },
    ]
  },
  {
    name: 'McDonalds',
    aiCombo: { 
      title: "Budget Macro Combo",
      items: ["McDouble (No Cheese)", "Apple Slices", "Water"],
      reason: "The most efficient protein-per-dollar meal on the menu.",
      totalCals: 390, 
      totalProtein: "22g",
      matchScore: "92%"
    },
    menu: [
      { id: 'md1', name: 'Big Mac', cals: 550, protein: '25g' },
      { id: 'md2', name: 'Quarter Pounder w/ Cheese', cals: 520, protein: '30g' },
      { id: 'md3', name: 'McChicken', cals: 400, protein: '14g' },
      { id: 'md4', name: 'McNuggets (10pc)', cals: 420, protein: '23g' },
      { id: 'md5', name: 'Medium Fries', cals: 320, protein: '5g' },
    ]
  },
  {
    name: 'Chipotle',
    aiCombo: { 
      title: "Clean Bulk Bowl",
      items: ["Bowl (Half Rice/Beans)", "Double Chicken", "Fajita Veggies"],
      reason: "Pure clean energy. Double protein spikes muscle synthesis.",
      totalCals: 650, 
      totalProtein: "60g",
      matchScore: "99%"
    },
    menu: [
      { id: 'ch1', name: 'Chicken Burrito', cals: 950, protein: '50g' },
      { id: 'ch2', name: 'Steak Bowl', cals: 700, protein: '40g' },
      { id: 'ch3', name: 'Chips & Guac', cals: 770, protein: '8g' },
    ]
  }
];

export default function MenuScreen() {
  const { name } = useLocalSearchParams();
  const router = useRouter();
  
  // Find Data
  const restaurantData = RESTAURANTS.find(r => r.name === name) || RESTAURANTS[0];
  const menu = restaurantData.menu || [];
  const combo = restaurantData.aiCombo;

  const [totalCals, setTotalCals] = useState(0);
  const [selectedCount, setSelectedCount] = useState(0);
  const [favorites, setFavorites] = useState({});

  const toggleFavorite = (itemId) => {
    setFavorites(prev => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const addToCart = (cals) => {
    setTotalCals(totalCals + cals);
    setSelectedCount(selectedCount + 1);
  };

  // --- THE NEW AI HEADER ---
  const renderHeader = () => (
    <View>
      {combo && (
        <View style={styles.aiContainer}>
          {/* AI Banner */}
          <View style={styles.aiHeaderRow}>
            <View style={styles.aiBadge}>
              <Ionicons name="sparkles" size={14} color="#fff" />
              <Text style={styles.aiBadgeText}>AI SUGGESTION</Text>
            </View>
            <Text style={styles.matchText}>{combo.matchScore} Match</Text>
          </View>

          {/* Combo Title */}
          <Text style={styles.comboTitle}>{combo.title}</Text>
          <Text style={styles.comboReason}>"{combo.reason}"</Text>

          {/* The 3 Combo Items */}
          <View style={styles.comboItemsBox}>
            {combo.items.map((item, index) => (
              <View key={index} style={styles.comboItemRow}>
                 <Ionicons name="checkmark-circle" size={18} color="#2563eb" />
                 <Text style={styles.comboItemText}>{item}</Text>
              </View>
            ))}
          </View>

          {/* Add All Button */}
          <TouchableOpacity 
            style={styles.addAllBtn} 
            activeOpacity={0.8}
            onPress={() => addToCart(combo.totalCals)}
          >
            <View>
               <Text style={styles.addAllLabel}>Add Full Meal</Text>
               <Text style={styles.addAllStats}>{combo.totalCals} Cal • {combo.totalProtein} Protein</Text>
            </View>
            <Ionicons name="add-circle" size={32} color="#fff" />
          </TouchableOpacity>
        </View>
      )}
      
      <Text style={styles.sectionTitle}>Full Menu</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Navbar */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#0f172a" />
        </TouchableOpacity>
        <Text style={styles.title}>{name}</Text>
      </View>

      <FlatList 
        data={menu}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={{ padding: 20, paddingBottom: 120 }}
        renderItem={({ item }) => (
          <View style={styles.menuItem}>
            <View style={{flex: 1}}>
              <Text style={styles.foodName}>{item.name}</Text>
              <Text style={styles.foodStats}>{item.cals} cal • {item.protein} protein</Text>
            </View>
            <View style={styles.actions}>
              <TouchableOpacity onPress={() => toggleFavorite(item.id)} style={{marginRight: 15}}>
                 <Ionicons name={favorites[item.id] ? "heart" : "heart-outline"} size={24} color={favorites[item.id] ? "#ef4444" : "#cbd5e1"} />
              </TouchableOpacity>
              <TouchableOpacity style={styles.addBtn} onPress={() => addToCart(item.cals)}>
                <Ionicons name="add" size={24} color="white" />
              </TouchableOpacity>
            </View>
          </View>
        )}
      />

      {/* Floating Counter */}
      {selectedCount > 0 && (
        <View style={styles.floater}>
          <View>
            <Text style={styles.floaterLabel}>Total Added</Text>
            <Text style={styles.floaterValue}>{totalCals} Calories</Text>
          </View>
          <TouchableOpacity style={styles.finishBtn}>
            <Text style={styles.finishText}>Log Meal</Text>
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 10 },
  backBtn: { padding: 8, backgroundColor: '#fff', borderRadius: 12, marginRight: 15 },
  title: { fontSize: 24, fontWeight: '800', color: '#0f172a' },
  
  // AI Card Styles
  aiContainer: { backgroundColor: '#fff', padding: 20, borderRadius: 24, marginBottom: 24, borderWidth: 1, borderColor: '#e2e8f0', shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 10, shadowOffset: {width:0, height:4} },
  aiHeaderRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  aiBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#0f172a', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 20, gap: 5 },
  aiBadgeText: { color: '#fff', fontSize: 10, fontWeight: '800', letterSpacing: 0.5 },
  matchText: { color: '#16a34a', fontWeight: '800', fontSize: 12 },
  
  comboTitle: { fontSize: 22, fontWeight: '800', color: '#0f172a', marginBottom: 5 },
  comboReason: { fontSize: 14, color: '#64748b', fontStyle: 'italic', marginBottom: 15 },
  
  comboItemsBox: { backgroundColor: '#f1f5f9', padding: 15, borderRadius: 16, marginBottom: 15 },
  comboItemRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 8 },
  comboItemText: { fontSize: 15, fontWeight: '600', color: '#334155' },

  addAllBtn: { backgroundColor: '#2563eb', padding: 16, borderRadius: 16, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  addAllLabel: { color: '#fff', fontWeight: '700', fontSize: 16 },
  addAllStats: { color: 'rgba(255,255,255,0.8)', fontSize: 13, fontWeight: '600', marginTop: 2 },

  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#0f172a', marginBottom: 10 },
  menuItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#fff', padding: 16, borderRadius: 16, marginBottom: 12 },
  foodName: { fontSize: 16, fontWeight: '700', color: '#334155', marginBottom: 4 },
  foodStats: { fontSize: 14, color: '#94a3b8', fontWeight: '500' },
  actions: { flexDirection: 'row', alignItems: 'center' },
  addBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#0f172a', justifyContent: 'center', alignItems: 'center' },
  floater: { position: 'absolute', bottom: 40, left: 20, right: 20, backgroundColor: '#0f172a', borderRadius: 24, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 20, shadowColor: '#0f172a', shadowOpacity: 0.3, shadowRadius: 10 },
  floaterLabel: { color: '#94a3b8', fontSize: 12, fontWeight: '600' },
  floaterValue: { color: '#fff', fontSize: 20, fontWeight: '800' },
  finishBtn: { backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 10, borderRadius: 14 },
  finishText: { fontWeight: '700', color: '#0f172a' }
});