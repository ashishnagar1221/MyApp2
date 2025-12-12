import { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
  Image,
} from 'react-native';
import { LinearGradient } from 'react-native-linear-gradient';
import {
  ChevronLeft,
  Play,
  PlayCircle,
  Shuffle,
  Lock,
} from 'lucide-react-native';
import { audioList } from '../api/audioApi';
import { useRoute } from '@react-navigation/native';
import LockedPopup from '../components/LockedPopup';

const DUMMY_AUDIOS = [
  {
    _id: '1',
    title: 'Lose It',
    artist: 'Austra',
    album: 'Future Politics',
    poster: { url: 'https://picsum.photos/200/300?random=1' },
    file: { url: 'https://dummy-audio-url-1.mp3' },
    duration: 210,
  },
  {
    _id: '2',
    title: 'White Sky',
    artist: 'Vampire Weekend',
    poster: { url: 'https://picsum.photos/200/300?random=2' },
    file: { url: 'https://dummy-audio-url-2.mp3' },
    duration: 185,
  },
  {
    _id: '3',
    title: 'Show Me How',
    artist: 'Men I Trust',
    poster: { url: 'https://picsum.photos/200/300?random=3' },
    file: { url: 'https://dummy-audio-url-3.mp3' },
    duration: 190,
  },
  {
    _id: '4',
    title: 'Dawn Chorus',
    artist: 'Thom Yorke',
    poster: { url: 'https://picsum.photos/200/300?random=4' },
    file: { url: 'https://dummy-audio-url-4.mp3' },
    duration: 250,
  },
  {
    _id: '5',
    title: 'Need',
    artist: 'Pinegrove',
    poster: { url: 'https://picsum.photos/200/300?random=5' },
    file: { url: 'https://dummy-audio-url-5.mp3' },
    duration: 200,
  },
];

const AlbumList = ({ navigation, setUserToken }) => {
  const [audios, setAudios] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [currentTrack, setCurrentTrack] = useState(null);

  const [visible, setVisible] = useState(false);

  const route = useRoute();
  const subCategory = route.params;

  useEffect(() => {
    audioList(subCategory?.id).then(result => {
      console.log(subCategory, result.data);
      setAudios(result?.data?.audios);
    });
  }, []);

  const toggleShuffle = () => {
    setIsShuffled(!isShuffled);
  };

  const handleTrackPress = (audio, index) => {
    navigation.navigate('Player');
  };

  const handlePlayAll = () => {};

  const logOut = async () => {
    await AsyncStorage.removeItem('userToken');
    setUserToken(null);
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={['#1DB954', '#1a1a1a', '#121212']}
        style={styles.gradient}
        locations={[0, 0.25, 0.4]}
      >
        <SafeAreaView style={styles.safeArea}>
          {/* HEADER */}
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => logOut()}
              style={styles.backButton}
            >
              <ChevronLeft size={28} color="#fff" />
            </TouchableOpacity>

            <Text style={styles.headerTitle}>Category</Text>

            <TouchableOpacity
              onPress={toggleShuffle}
              style={styles.shuffleButton}
            >
              <Shuffle size={22} color={isShuffled ? '#1DB954' : '#fff'} />
            </TouchableOpacity>
          </View>

          {/* CONTENT */}
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#1DB954" />
            </View>
          ) : (
            <ScrollView
              style={styles.scrollView}
              contentContainerStyle={[
                styles.scrollContent,
                currentTrack && styles.scrollContentWithPlayer,
              ]}
            >
              {/* PLAY ALL SECTION */}
              <View style={styles.playAllContainer}>
                <TouchableOpacity
                  style={styles.playAllButton}
                  onPress={handlePlayAll}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={['#1DB954', '#1aa34a']}
                    style={styles.playAllGradient}
                  >
                    <PlayCircle size={28} color="#fff" />
                    <Text style={styles.playAllText}>Play All</Text>
                  </LinearGradient>
                </TouchableOpacity>

                <Text style={styles.trackCount}>{audios.length} tracks</Text>
              </View>

              {/* TRACK LIST */}
              {audios.map((audio, index) => (
                <TouchableOpacity
                  key={audio.id}
                  style={styles.trackItem}
                  onPress={() =>
                    audio.locked === true
                      ? setVisible(!visible)
                      : handleTrackPress(audio, index)
                  }
                >
                  <View style={styles.trackLeft}>
                    <Image
                      // source={{ uri: audio.poster.url }}
                      style={styles.trackImage}
                    />

                    <View style={styles.trackInfo}>
                      <Text style={styles.trackTitle} numberOfLines={1}>
                        {audio.title}
                      </Text>
                      <Text style={styles.trackArtist} numberOfLines={1}>
                        {/* {audio.artist} */} ShiVam Kingg Singhh
                      </Text>
                    </View>
                  </View>

                  <TouchableOpacity
                    style={styles.playButton}
                    // onPress={() => handleTrackPress(audio, index)}
                  >
                    {audio.locked ? (
                      <Lock size={20} color="#1DB954" />
                    ) : (
                      <Play size={20} color="#1DB954" />
                    )}
                  </TouchableOpacity>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </SafeAreaView>
      </LinearGradient>
      <LockedPopup
        visible={visible}
        setVisible={setVisible}
        navigation={navigation}
      />
    </View>
  );
};

export default AlbumList;

// ------------------------------------------------------------------------
// STYLES
// ------------------------------------------------------------------------
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  gradient: { flex: 1 },
  safeArea: { flex: 1 },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  backButton: { padding: 8 },
  headerTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  shuffleButton: { padding: 10 },

  scrollView: { flex: 1 },
  scrollContent: { padding: 20 },
  scrollContentWithPlayer: { paddingBottom: 96 },

  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },

  /** PLAY ALL */
  playAllContainer: {
    marginBottom: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  playAllButton: {
    borderRadius: 24,
    overflow: 'hidden',
  },
  playAllGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  playAllText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  trackCount: { color: '#b3b3b3', fontSize: 14, fontWeight: '600' },

  /** TRACK ITEMS */
  trackItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 8,
    marginBottom: 8,
  },

  trackLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },

  trackImage: { width: 56, height: 56, borderRadius: 8 },

  trackInfo: { flex: 1, marginLeft: 12 },
  trackTitle: { fontSize: 16, fontWeight: '600', color: '#fff' },
  trackArtist: { fontSize: 14, color: '#b3b3b3' },

  playButton: { padding: 8 },
});
