import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Animated, FlatList, Image, LayoutAnimation, Modal, Platform, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, UIManager, View } from 'react-native';
import Svg, { Circle, G } from 'react-native-svg';
import { RESTAURANTS } from './constants/data';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

// --- CONFIGURATION ---
const GOALS = {
  PROTEIN: 200, 
  CARBS: 250,   
  FAT: 70       
};

// Ring Dimensions
const SIZE = 60;
const CENTER = SIZE / 2;
const STROKE_WIDTH = 3.5;
const RADIUS_1 = 26; 
const RADIUS_2 = 19; 
const RADIUS_3 = 12; 

const CIRCUM_1 = 2 * Math.PI * RADIUS_1;
const CIRCUM_2 = 2 * Math.PI * RADIUS_2;
const CIRCUM_3 = 2 * Math.PI * RADIUS_3;

// Categories for filtering (Dynamic based on menu items would be ideal, but hardcoded for now)
const CATEGORIES = ["All", "Burgers", "Chicken", "Sides", "Drinks"];

export default function MenuScreen() {
  const { name } = useLocalSearchParams();
  const router = useRouter();
  
  const restaurant = RESTAURANTS.find(r => r.name === name) || RESTAURANTS[0];
  const hack = restaurant.aiHack;
  const menu = restaurant.menu;

  const [quantities, setQuantities] = useState({});
  const [favorites, setFavorites] = useState({});
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedItem, setSelectedItem] = useState(null); // For customization modal
  
  // 3 Animated Values for 3 Rings
  const progressProtein = useRef(new Animated.Value(0)).current;
  const progressCarbs = useRef(new Animated.Value(0)).current;
  const progressFat = useRef(new Animated.Value(0)).current;

  // --- LOGIC ---
  const updateQuantity = (id, delta) => {
    if (delta > 0) Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    else Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

    setQuantities(prev => {
      const current = prev[id] || 0;
      const newCount = Math.max(0, current + delta);
      const updated = { ...prev, [id]: newCount };
      if (newCount === 0) delete updated[id];
      return updated;
    });
  };

  const toggleFavorite = (id) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setFavorites(prev => ({...prev, [id]: !prev[id]}));
  };

  // --- LIVE CALCULATOR ---
  let totalCals = 0;
  let totalProtein = 0;
  let totalItems = 0;

  Object.keys(quantities).forEach(id => {
    const count = quantities[id];
    let p = 0, c = 0;

    if (id === 'hack') {
      c = hack.cals;
      p = parseInt(hack.protein);
    } else {
      const item = menu.find(i => i.id === id);
      if (item) {
        c = item.cals;
        p = parseInt(item.protein);
      }
    }
    
    totalCals += c * count;
    totalProtein += p * count;
    totalItems += count;
  });

  // ESTIMATE MACROS
  const calsFromProtein = totalProtein * 4;
  const remainingCals = Math.max(0, totalCals - calsFromProtein);
  const estimatedCarbs = Math.floor((remainingCals * 0.5) / 4);
  const estimatedFat = Math.floor((remainingCals * 0.5) / 9);

  // --- ANIMATION LOOP ---
  useEffect(() => {
    const animate = (val, target, max) => {
      Animated.timing(val, {
        toValue: Math.min(target / max, 1),
        duration: 600,
        useNativeDriver: true,
        useNativeDriver: false 
      }).start();
    };

    animate(progressProtein, totalProtein, GOALS.PROTEIN);
    animate(progressCarbs, estimatedCarbs, GOALS.CARBS);
    animate(progressFat, estimatedFat, GOALS.FAT);

  }, [totalCals, totalProtein]);

  const AnimatedCircle = Animated.createAnimatedComponent(Circle);

  // Filter Menu Logic
  const filteredMenu = activeCategory === "All" 
    ? menu 
    : menu.filter(item => {
        // Simple string matching for demo purposes
        if (activeCategory === "Burgers") return item.name.includes("Burger") || item.name.includes("Mac") || item.name.includes("Whopper");
        if (activeCategory === "Chicken") return item.name.includes("Chicken") || item.name.includes("Nuggets");
        if (activeCategory === "Sides") return item.name.includes("Fries") || item.name.includes("Rings") || item.name.includes("Sticks");
        if (activeCategory === "Drinks") return item.name.includes("Shake") || item.name.includes("Coke") || item.name.includes("Water");
        return true;
    });

  const renderHeader = () => (
    <View style={styles.headerContent}>
      <View style={styles.hackCard}>
        <View style={styles.hackHeader}>
          <View style={styles.hackBadge}>
            <Ionicons name="flash" size={14} color="#000" />
            <Text style={styles.hackBadgeText}>CALIPER CUSTOM ORDER</Text>
          </View>
          <View style={styles.hackStats}>
             <Text style={styles.statText}>{hack.protein} Protein</Text>
             <View style={styles.dot} />
             <Text style={styles.statText}>{hack.cals} Cal</Text>
          </View>
        </View>

        <Text style={styles.hackTitle}>{hack.name}</Text>
        <View style={styles.scriptBox}>
          <Text style={styles.scriptLabel}>ORDER THIS:</Text>
          <Text style={styles.scriptText}>"{hack.orderScript}"</Text>
        </View>

        {quantities['hack'] > 0 ? (
          <View style={styles.hackCounter}>
            <TouchableOpacity onPress={() => updateQuantity('hack', -1)} style={styles.hackCountBtn}>
               <Ionicons name="remove" size={24} color="#000" />
            </TouchableOpacity>
            <Text style={styles.hackCountText}>{quantities['hack']}</Text>
            <TouchableOpacity onPress={() => updateQuantity('hack', 1)} style={styles.hackCountBtn}>
               <Ionicons name="add" size={24} color="#000" />
            </TouchableOpacity>
          </View>
        ) : (
          <TouchableOpacity style={styles.hackAddBtn} onPress={() => updateQuantity('hack', 1)}>
            <Text style={styles.hackBtnText}>Add Custom Meal to Log</Text>
            <Ionicons name="add-circle" size={20} color="#000" />
          </TouchableOpacity>
        )}
      </View>

      {/* CATEGORY TABS */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryScroll}>
        {CATEGORIES.map((cat, index) => (
          <TouchableOpacity 
            key={index} 
            onPress={() => {
              Haptics.selectionAsync();
              setActiveCategory(cat);
            }}
            style={[styles.categoryChip, activeCategory === cat && styles.activeCategoryChip]}
          >
            <Text style={[styles.categoryText, activeCategory === cat && styles.activeCategoryText]}>{cat}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.sectionTitle}>{activeCategory} Menu</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      <View style={styles.heroContainer}>
        <Image source={restaurant.image} style={styles.heroImage} resizeMode="cover" />
        <View style={styles.heroOverlay} />
        <View style={styles.navBar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.heroTitle} numberOfLines={1}>{restaurant.name}</Text>
          <View style={{width: 40}} /> 
        </View>
      </View>

      <FlatList 
        data={filteredMenu}
        keyExtractor={item => item.id}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => {
          const count = quantities[item.id] || 0;
          return (
            <TouchableOpacity 
              activeOpacity={0.9}
              onLongPress={() => {
                 Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
                 setSelectedItem(item); // Open "Customization" Modal idea
              }}
              style={[styles.menuCard, count > 0 && styles.activeCard]}
            >
              <View style={styles.menuInfo}>
                <Text style={styles.menuName}>{item.name}</Text>
                <View style={styles.row}>
                  <Text style={styles.menuMeta}>{item.cals} Cal</Text>
                  <View style={styles.metaDot} />
                  <Text style={styles.menuMeta}>{item.protein} Protein</Text>
                </View>
                <Text style={styles.menuPrice}>{item.price}</Text>
              </View>
              
              <View style={styles.actions}>
                {count > 0 ? (
                  <View style={styles.stepper}>
                    <TouchableOpacity onPress={() => updateQuantity(item.id, -1)} style={styles.stepBtn}>
                      <Ionicons name="remove" size={18} color="#fff" />
                    </TouchableOpacity>
                    <Text style={styles.stepText}>{count}</Text>
                    <TouchableOpacity onPress={() => updateQuantity(item.id, 1)} style={styles.stepBtn}>
                      <Ionicons name="add" size={18} color="#fff" />
                    </TouchableOpacity>
                  </View>
                ) : (
                  <View style={{flexDirection:'row', gap: 10}}>
                     <TouchableOpacity onPress={() => toggleFavorite(item.id)} style={styles.iconBtn}>
                        <Ionicons name={favorites[item.id] ? "heart" : "heart-outline"} size={24} color={favorites[item.id] ? "#ef4444" : "#cbd5e1"} />
                     </TouchableOpacity>
                     <TouchableOpacity onPress={() => updateQuantity(item.id, 1)} style={styles.addBtn}>
                        <Ionicons name="add" size={24} color="#fff" />
                     </TouchableOpacity>
                  </View>
                )}
              </View>
            </TouchableOpacity>
          );
        }}
        ListEmptyComponent={
            <View style={{padding: 40, alignItems:'center'}}>
                <Text style={{color:'#999'}}>No items found in this category.</Text>
            </View>
        }
      />

      {/* SMART DOCK */}
      {totalItems > 0 && (
        <View style={styles.smartDockWrapper}>
          <View style={styles.smartDock}>
            <View style={styles.dockLeft}>
              <View style={styles.chartContainer}>
                <Svg height={SIZE} width={SIZE}>
                  <G rotation="-90" origin={`${CENTER}, ${CENTER}`}>
                    {/* RINGS */}
                    <Circle cx={CENTER} cy={CENTER} r={RADIUS_1} stroke="#333" strokeWidth={STROKE_WIDTH} fill="transparent" />
                    <AnimatedCircle
                      cx={CENTER} cy={CENTER} r={RADIUS_1}
                      stroke="#22c55e" strokeWidth={STROKE_WIDTH} fill="transparent" strokeLinecap="round"
                      strokeDasharray={CIRCUM_1}
                      strokeDashoffset={progressProtein.interpolate({ inputRange:[0,1], outputRange:[CIRCUM_1, 0] })}
                    />
                    <Circle cx={CENTER} cy={CENTER} r={RADIUS_2} stroke="#333" strokeWidth={STROKE_WIDTH} fill="transparent" />
                    <AnimatedCircle
                      cx={CENTER} cy={CENTER} r={RADIUS_2}
                      stroke="#eab308" strokeWidth={STROKE_WIDTH} fill="transparent" strokeLinecap="round"
                      strokeDasharray={CIRCUM_2}
                      strokeDashoffset={progressCarbs.interpolate({ inputRange:[0,1], outputRange:[CIRCUM_2, 0] })}
                    />
                    <Circle cx={CENTER} cy={CENTER} r={RADIUS_3} stroke="#333" strokeWidth={STROKE_WIDTH} fill="transparent" />
                    <AnimatedCircle
                      cx={CENTER} cy={CENTER} r={RADIUS_3}
                      stroke="#ef4444" strokeWidth={STROKE_WIDTH} fill="transparent" strokeLinecap="round"
                      strokeDasharray={CIRCUM_3}
                      strokeDashoffset={progressFat.interpolate({ inputRange:[0,1], outputRange:[CIRCUM_3, 0] })}
                    />
                  </G>
                </Svg>
              </View>
              <View>
                <Text style={styles.dockLabel}>Macro Impact</Text>
                <Text style={styles.dockStats}>{totalProtein}g Pro • {totalCals} Cal</Text>
                <Text style={styles.dockSubStats}>~{estimatedCarbs}g Carbs • ~{estimatedFat}g Fat</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.logBtn}>
              <Text style={styles.logBtnText}>Log {totalItems}</Text>
              <Ionicons name="arrow-forward" size={18} color="#000" />
            </TouchableOpacity>
          </View>
        </View>
      )}

      {/* QUICK CUSTOMIZE MODAL (Basic Implementation) */}
      <Modal
        visible={selectedItem !== null}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setSelectedItem(null)}
      >
        <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
                <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>Customize {selectedItem?.name}</Text>
                    <TouchableOpacity onPress={() => setSelectedItem(null)}>
                        <Ionicons name="close-circle" size={28} color="#999" />
                    </TouchableOpacity>
                </View>
                <Text style={{color:'#666', marginBottom: 20}}>Quick mods to hit your goals:</Text>
                
                <TouchableOpacity style={styles.modOption}>
                    <Text style={styles.modText}>Remove Bun</Text>
                    <Text style={styles.modStat}>-150 Cal</Text>
                    <Ionicons name="radio-button-off" size={20} color="#ccc" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.modOption}>
                    <Text style={styles.modText}>No Mayo/Sauce</Text>
                    <Text style={styles.modStat}>-80 Cal</Text>
                    <Ionicons name="radio-button-off" size={20} color="#ccc" />
                </TouchableOpacity>
                 <TouchableOpacity style={styles.modOption}>
                    <Text style={styles.modText}>Double Meat</Text>
                    <Text style={styles.modStat}>+20g Pro</Text>
                    <Ionicons name="radio-button-off" size={20} color="#ccc" />
                </TouchableOpacity>

                <TouchableOpacity style={styles.saveModBtn} onPress={() => setSelectedItem(null)}>
                    <Text style={styles.saveModText}>Save Changes</Text>
                </TouchableOpacity>
            </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f4f7' },
  heroContainer: { height: 280, width: '100%', position: 'absolute', top: 0, zIndex: 0 },
  heroImage: { width: '100%', height: '100%' },
  heroOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: 'rgba(0,0,0,0.5)' },
  navBar: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: Platform.OS === 'ios' ? 60 : 40, paddingHorizontal: 20 },
  backBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.25)', justifyContent: 'center', alignItems: 'center' },
  heroTitle: { fontSize: 24, fontWeight: '800', color: '#fff', textShadowColor: 'rgba(0, 0, 0, 0.75)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 10, flex: 1, textAlign: 'center' },
  scrollContent: { paddingTop: 240, paddingBottom: 120, paddingHorizontal: 20 },
  headerContent: { marginBottom: 10 },
  
  // Hack Card
  hackCard: { backgroundColor: '#171717', borderRadius: 24, padding: 24, marginBottom: 20, shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 20, elevation: 10 },
  hackHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  hackBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FCD34D', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, gap: 6 },
  hackBadgeText: { fontSize: 10, fontWeight: '900', color: '#000', letterSpacing: 0.5 },
  hackStats: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  statText: { color: '#fff', fontWeight: '700', fontSize: 13 },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#666' },
  hackTitle: { color: '#fff', fontSize: 22, fontWeight: '800', marginBottom: 15, lineHeight: 28 },
  scriptBox: { backgroundColor: '#333', padding: 18, borderRadius: 12, marginBottom: 15, borderLeftWidth: 4, borderLeftColor: '#FCD34D' },
  scriptLabel: { color: '#FCD34D', fontSize: 10, fontWeight: '900', marginBottom: 6, letterSpacing: 1 },
  scriptText: { color: '#fff', fontSize: 15, lineHeight: 22, fontWeight: '500', fontStyle: 'italic' },
  hackAddBtn: { backgroundColor: '#fff', borderRadius: 14, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', paddingVertical: 14, gap: 10 },
  hackBtnText: { color: '#000', fontWeight: '800', fontSize: 15 },
  hackCounter: { backgroundColor: '#fff', borderRadius: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 6 },
  hackCountBtn: { width: 44, height: 44, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f2f4f7', borderRadius: 10 },
  hackCountText: { fontSize: 18, fontWeight: '800', color: '#000' },

  // Categories
  categoryScroll: { marginBottom: 15 },
  categoryChip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#fff', marginRight: 10, borderWidth: 1, borderColor: '#e2e8f0' },
  activeCategoryChip: { backgroundColor: '#1a1a1a', borderColor: '#1a1a1a' },
  categoryText: { fontWeight: '600', color: '#64748b' },
  activeCategoryText: { color: '#fff' },

  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#1a1a1a', marginBottom: 10, marginLeft: 5 },
  
  // Menu Items
  menuCard: { backgroundColor: '#fff', borderRadius: 16, padding: 16, marginBottom: 14, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.05, shadowRadius: 10, elevation: 3 },
  activeCard: { borderColor: '#1a1a1a', borderWidth: 2 },
  menuInfo: { flex: 1, paddingRight: 10 },
  menuName: { fontSize: 16, fontWeight: '700', color: '#1a1a1a', marginBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  menuMeta: { fontSize: 13, color: '#666', fontWeight: '500' },
  metaDot: { width: 3, height: 3, borderRadius: 1.5, backgroundColor: '#ccc', marginHorizontal: 6 },
  menuPrice: { fontSize: 14, fontWeight: '700', color: '#16a34a' },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  iconBtn: { padding: 5 },
  addBtn: { backgroundColor: '#1a1a1a', borderRadius: 12, width: 40, height: 40, justifyContent: 'center', alignItems: 'center' },
  stepper: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#1a1a1a', borderRadius: 20, padding: 4 },
  stepBtn: { width: 32, height: 32, justifyContent: 'center', alignItems: 'center' },
  stepText: { color: '#fff', fontWeight: '700', fontSize: 14, minWidth: 20, textAlign: 'center' },
  
  // Smart Dock
  smartDockWrapper: { position: 'absolute', bottom: 40, left: 20, right: 20 },
  smartDock: { 
    backgroundColor: '#1a1a1a', 
    borderRadius: 24, 
    paddingHorizontal: 16, paddingVertical: 12, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    shadowColor: '#000', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.25, shadowRadius: 10, elevation: 10
  },
  dockLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  chartContainer: { justifyContent: 'center', alignItems: 'center', width: SIZE, height: SIZE },
  dockLabel: { color: '#a3a3a3', fontSize: 10, fontWeight: '600', marginBottom: 2, textTransform: 'uppercase', letterSpacing: 0.5 },
  dockStats: { color: '#fff', fontSize: 15, fontWeight: '800' },
  dockSubStats: { color: '#666', fontSize: 11, fontWeight: '600', marginTop: 1 },
  logBtn: { backgroundColor: '#fff', paddingHorizontal: 16, paddingVertical: 12, borderRadius: 16, flexDirection: 'row', alignItems: 'center', gap: 6 },
  logBtnText: { color: '#000', fontWeight: '800', fontSize: 14 },

  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, paddingBottom: 40 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  modalTitle: { fontSize: 20, fontWeight: '800', color: '#1a1a1a' },
  modOption: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#f1f5f9' },
  modText: { fontSize: 16, fontWeight: '600', color: '#333' },
  modStat: { fontSize: 14, color: '#22c55e', fontWeight: '700' },
  saveModBtn: { backgroundColor: '#1a1a1a', borderRadius: 16, padding: 18, alignItems: 'center', marginTop: 25 },
  saveModText: { color: '#fff', fontWeight: '800', fontSize: 16 }
});