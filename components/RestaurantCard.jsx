import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function RestaurantCard({ item }) {
  const router = useRouter();
  // This line makes the heart button alive
  const [isLiked, setIsLiked] = useState(false);

  return (
    <TouchableOpacity 
      activeOpacity={0.9}
      onPress={() => router.push({ pathname: "/menu", params: { name: item.name } })}
    >
      <View style={styles.cardContent}>
        <Image 
          source={item.image} 
          style={styles.imagePlaceholder} 
          resizeMode="cover"
        />

        {/* THE FIXED FAVORITES BUTTON */}
        <TouchableOpacity 
          style={styles.heartBtn}
          onPress={() => setIsLiked(!isLiked)} // Toggles true/false
        >
          <Ionicons 
            name={isLiked ? "heart" : "heart-outline"} // Changes icon shape
            size={24} 
            color={isLiked ? "#ef4444" : "white"} // Changes color to red
          />
        </TouchableOpacity>

        <View style={styles.textContainer}>
          <View style={styles.headerRow}>
            <Text style={styles.cardName}>{item.name}</Text>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={12} color="#f59e0b" />
              <Text style={styles.ratingText}>4.8</Text>
            </View>
          </View>
          
          <Text style={styles.cardDesc}>{item.description}</Text>

          <View style={styles.cardBottom}>
            <View style={styles.tagsRow}>
              <View style={styles.tag}>
                <Text style={styles.tagText}>Fast Food</Text>
              </View>
              <View style={styles.tag}>
                <Text style={styles.tagText}>High Protein</Text>
              </View>
            </View>

            <View style={styles.addBtn}>
              <Ionicons name="arrow-forward" size={20} color="white" />
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  cardContent: { 
    marginBottom: 24, borderRadius: 20, backgroundColor: '#fff',
    shadowColor: '#000', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1, shadowRadius: 10, elevation: 5, 
    marginHorizontal: 20, 
  },
  imagePlaceholder: {
    width: '100%', height: 180, borderTopLeftRadius: 20, borderTopRightRadius: 20, backgroundColor: '#f1f5f9'
  },
  textContainer: { padding: 16 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  cardName: { fontSize: 20, fontWeight: '800', color: '#0f172a' },
  ratingBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fffbeb', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 12, gap: 4 },
  ratingText: { fontSize: 12, fontWeight: '700', color: '#b45309' },
  cardDesc: { fontSize: 14, color: '#64748b', marginBottom: 12 },
  cardBottom: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  tagsRow: { flexDirection: 'row', gap: 8 },
  tag: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 8, backgroundColor: '#f1f5f9' },
  tagText: { fontSize: 11, fontWeight: '700', color: '#64748b' },
  addBtn: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#0f172a', justifyContent: 'center', alignItems: 'center' },
  heartBtn: { position: 'absolute', top: 16, right: 16, padding: 8, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.3)', zIndex: 10 },
});