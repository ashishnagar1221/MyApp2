import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ImageBackground,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import MiniPlayer from '../components/MiniPlayer';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { LogOut, Music2, Music, Guitar, Mic, Radio, Music4, Disc, Heart } from 'lucide-react-native';
import { subCategoryList } from '../api/categoryApi';
import { useRoute } from '@react-navigation/native';

const logOut = async () => {};

const iconMap = {
  Music,
  Guitar,
  Mic,
  Radio,
  Music2,
  Music4,
  Disc,
  Heart,
};



const SubCategoryScreen = ({ navigation, setUserToken }) => {
  const [SubCategoryList, setSubCategoryList] = useState([]);
  const route = useRoute();
  const category = route.params;

  useEffect(() => {
    subCategoryList(category?.id).then(result => {
      setSubCategoryList(result.data);
      console.log(result.data);
    });
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={['#1DB954', '#1a1a1a', '#121212']}
        style={styles.gradient}
        locations={[0, 0.3, 0.5]}
      >
        <SafeAreaView style={styles.safeArea}>
          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.header}>
              <View>
                <Text style={styles.greeting}>Welcome back,</Text>
                <Text style={styles.userName}>
                  {'Music Lover'}
                  {/* {user?.name || 'Music Lover'} */}
                </Text>
              </View>
              <TouchableOpacity
                onPress={async () => {
                  await AsyncStorage.removeItem('userToken');
                  setUserToken(null);
                }}
                style={styles.logoutButton}
              >
                <LogOut size={24} color="#fff" />
              </TouchableOpacity>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Browse by Subcategory</Text>
              <View style={styles.categoriesGrid}>
                {SubCategoryList.map(subCategory => {
                  const IconComponent = iconMap[subCategory.icon] || Music;
                  return (
                    <TouchableOpacity
                      key={subCategory.id}
                      style={styles.categoryCard}
                      onPress={() => navigation.navigate('AlbumList',subCategory)}
                      activeOpacity={0.8}
                    >
                      {/* <ImageBackground
                        // source={{
                        //   uri: `http://192.168.29.143:3600/${subCategory.thumbnail.replace(
                        //     /\\/g,
                        //     '/',
                        //   )}`,
                        // }}
                        style={styles.container}
                        resizeMode="cover"
                      ></ImageBackground> */}
                      <LinearGradient
                        colors={['#282828', '#1a1a1a']}
                        style={styles.categoryGradient}
                      >
                        <IconComponent
                          size={32}
                          color="#1DB954"
                          strokeWidth={2}
                        />
                        <Text style={styles.categoryName}>{subCategory.name}</Text>
                      </LinearGradient>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Recently Played</Text>
              <View style={styles.emptyState}>
                <Music2 size={48} color="#666" />
                <Text style={styles.emptyText}>No recent tracks</Text>
                <Text style={styles.emptySubtext}>
                  Start listening to see your history
                </Text>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>

      <MiniPlayer />
    </View>
  );
};

export default SubCategoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 32,
  },
  scrollContentWithPlayer: {
    paddingBottom: 96,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
  },
  greeting: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
  },
  userName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 4,
  },
  logoutButton: {
    padding: 8,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  categoryCard: {
    width: '48%',
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  categoryGradient: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  categoryName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 48,
    gap: 8,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#999',
    marginTop: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});
