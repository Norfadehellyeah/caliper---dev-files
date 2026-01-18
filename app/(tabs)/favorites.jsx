import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useState } from 'react';
import { Alert, FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// ✅ CORRECT PATH: Go up one folder (../) to find constants
import { RESTAURANTS } from '../constants/data';

// --- MOCK FAVORITES ---
const MY_FAVS = [
  RESTAURANTS[0].menu[0], // Whopper Jr
  RESTAURANTS[1].menu[12], // Power Bowl
  RESTAURANTS[2].menu[2], // McDouble
];

export default function FavoritesScreen() {
  const [favorites, setFavorites] = useState(MY_FAVS);
  
  const spinTheWheel = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    const randomItem = favorites[Math.floor(Math.random() * favorites.length)];
    Alert.alert("Caliper Picked For You:", `🍔 ${randomItem.name}\n\nGo get those gains!`);
  };

  const removeFav = (id) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setFavorites(prev => prev.filter(item => item.id !== id));
  };

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.title}>Your Rotation</Text>
      <Text style={styles.subtitle}>{favorites.length} meals saved</Text>

      {/* RANDOMIZER BUTTON */}
      <TouchableOpacity style={styles.randomizerCard} onPress={spinTheWheel}>
        <View style={styles.randomIconBox}>
          <Ionicons name="dice" size={24} color="#fff" />
        </View>
        <View>
          <Text style={styles.randomTitle}>Can't Decide?</Text>
          <Text style={styles.randomSub}>Tap to let Caliper pick for you</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="rgba(255,255,255,0.5)" />
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Saved Meals</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={item => item.id}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={{ paddingBottom: 100 }}
        renderItem={({ item }) => {
          const isHighProtein = parseInt(item.protein) >= 30;

          return (
            <View style={styles.favCard}>
              <View style={styles.cardInfo}>
                {isHighProtein && (
                  <View style={styles.badge}>
                    <Ionicons name="trophy" size={10} color="#fff" />
                    <Text style={styles.badgeText}>HIGH PROTEIN</Text>
                  </View>
                )}
                <Text style={styles.cardName}>{item.name}</Text>
                <Text style={styles.cardStats}>{item.cals} Cal • {item.protein} Protein</Text>
              </View>

              <TouchableOpacity onPress={() => removeFav(item.id)} style={styles.removeBtn}>
                 <Ionicons name="heart-dislike" size={22} color="#94a3b8" />
              </TouchableOpacity>
            </View>
          );
        }}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="heart-outline" size={48} color="#ccc" />
            <Text style={styles.emptyText}>No favorites yet.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  header: { padding: 20 },
  title: { fontSize: 32, fontWeight: '800', color: '#0f172a' },
  subtitle: { fontSize: 16, color: '#64748b', marginBottom: 20 },
  
  // Randomizer Card
  randomizerCard: { 
    backgroundColor: '#1a1a1a', 
    borderRadius: 20, 
    padding: 20, 
    flexDirection: 'row', 
    alignItems: 'center', 
    gap: 15, 
    marginBottom: 30, 
    shadowColor: '#000', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.2, shadowRadius: 12 
  },
  randomIconBox: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#333', justifyContent: 'center', alignItems: 'center' },
  randomTitle: { color: '#fff', fontSize: 16, fontWeight: '700' },
  randomSub: { color: '#888', fontSize: 13 },
  
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#0f172a', marginBottom: 10 },
  
  // List Items
  favCard: { 
    backgroundColor: '#fff', 
    marginHorizontal: 20, 
    marginBottom: 12, 
    borderRadius: 16, 
    padding: 18, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6 
  },
  cardName: { fontSize: 16, fontWeight: '700', color: '#1e293b', marginBottom: 4 },
  cardStats: { color: '#64748b', fontWeight: '500' },
  
  badge: { flexDirection: 'row', alignItems: 'center', gap: 4, backgroundColor: '#FCD34D', alignSelf: 'flex-start', paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, marginBottom: 6 },
  badgeText: { fontSize: 10, fontWeight: '800', color: '#78350f' },

  emptyState: { alignItems: 'center', marginTop: 50, gap: 10 },
  emptyText: { color: '#94a3b8', fontSize: 16, fontWeight: '600' }
});