import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { FlatList, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// ---------------------------------------------------------
// ✅ FIXED IMPORTS: 
// If your components folder is at the root, keep ../../
// If your constants folder is in 'app', use ../
// ---------------------------------------------------------
import RestaurantCard from '../../components/RestaurantCard';
import { RESTAURANTS } from '../constants/data';

const categories = ["High Protein", "Low Carb", "Cheat Day", "Under $10"];

export default function Page() {
  const router = useRouter();

  const renderHeader = () => (
    <View style={styles.headerContainer}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.greeting}>Hello, Matthew</Text>
          <Text style={styles.subGreeting}>Fuel your gains today.</Text>
        </View>
        <TouchableOpacity style={styles.profileBtn}>
          <Ionicons name="person" size={20} color="white" />
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Suggested For You</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
        
        {/* FAVORITES SHORTCUT */}
        <TouchableOpacity 
          style={[styles.chip, styles.activeChip]} 
          onPress={() => router.push('/favorites')}
        >
          <Ionicons name="heart" size={16} color="#fff" style={{marginRight: 6}} />
          <Text style={[styles.chipText, styles.activeChipText]}>Favorites</Text>
        </TouchableOpacity>

        {categories.map((cat, index) => (
          <TouchableOpacity key={index} style={styles.chip}>
            <Text style={styles.chipText}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.sectionTitle}>Nearby Restaurants</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <FlatList 
        data={RESTAURANTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <RestaurantCard item={item} />}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8fafc' },
  headerContainer: { paddingBottom: 10 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 10, marginBottom: 20 },
  greeting: { fontSize: 28, fontWeight: '800', color: '#0f172a' },
  subGreeting: { fontSize: 16, color: '#64748b', marginTop: 4 },
  profileBtn: { width: 44, height: 44, borderRadius: 22, backgroundColor: '#0f172a', justifyContent: 'center', alignItems: 'center' },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#0f172a', marginLeft: 20, marginBottom: 12 },
  filterScroll: { paddingLeft: 20, marginBottom: 24 },
  chip: { paddingHorizontal: 20, paddingVertical: 10, backgroundColor: '#fff', borderRadius: 20, marginRight: 10, borderWidth: 1, borderColor: '#e2e8f0', flexDirection: 'row', alignItems: 'center' },
  activeChip: { backgroundColor: '#0f172a', borderColor: '#0f172a' },
  chipText: { fontWeight: '600', color: '#475569' },
  activeChipText: { color: '#fff' },
});