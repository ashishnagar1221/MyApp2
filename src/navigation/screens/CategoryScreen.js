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
import { ChevronLeft, Play, PlayCircle, Shuffle } from 'lucide-react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useState } from 'react';
import MiniPlayer from '../../components/MiniPlayer';

const CategoryScreen = ({ navigation }) => {
  const handlePlayAll = () => {};
  const [isShuffled,setIsShuffled] = useState(false)

  const handleTrackPress = () => {};

  const toggleShuffle = () =>{

  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={['#1DB954', '#1a1a1a', '#121212']}
        style={styles.gradient}
        locations={[0, 0.25, 0.4]}
      >
        <SafeAreaView style={styles.safeArea}>
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => navigation.navigate('Login')}
              style={styles.backButton}
            >
              <ChevronLeft size={28} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.headerTitle}>
              {/* {categoryId.charAt(0).toUpperCase() + categoryId.slice(1)} */}
              Pop Jazz
            </Text>
            {/* {audios.length > 0 && ( */}
              <TouchableOpacity
                onPress={toggleShuffle}
                style={styles.shuffleButton}
              >
                <Shuffle size={22} color={isShuffled ? '#1DB954' : '#fff'} />
              </TouchableOpacity>
            {/* )} */}
            {/* {audios.length === 0 && <View style={styles.headerSpacer} />} */}
          </View>

          {/* {isLoading ? ( */}
            {true ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#1DB954" />
            </View>
          ) : error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>Failed to load tracks</Text>
              <Text style={styles.errorSubtext}>
                Please check your connection and try again
              </Text>
            </View>
          ) : false === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No tracks available</Text>
              <Text style={styles.emptySubtext}>
                Check back later for new music
              </Text>
            </View>
          ) : (
            <ScrollView
              style={styles.scrollView}
              contentContainerStyle={[
                styles.scrollContent,
                currentTrack && styles.scrollContentWithPlayer,
              ]}
              showsVerticalScrollIndicator={false}
            >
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
                    <PlayCircle size={28} color="#fff" fill="#fff" />
                    <Text style={styles.playAllText}>Play All</Text>
                  </LinearGradient>
                </TouchableOpacity>
                <Text style={styles.trackCount}>
                 1 track {/* {audios.length} {audios.length === 1 ? 'track' : 'tracks'} */}
                </Text>
              </View>

              {audios.map((audio, index) => (
                <TouchableOpacity
                  key={audio._id}
                  style={styles.trackItem}
                //   onPress={() => handleTrackPress(audio, index)}
                  onPress={() => {}}
                  activeOpacity={0.7}
                >
                  <View style={styles.trackLeft}>
                    {audio.poster?.url ? (
                      <Image
                        source={{ uri: audio.poster.url }}
                        style={styles.trackImage}
                      />
                    ) : (
                      <View
                        style={[
                          styles.trackImage,
                          styles.trackImagePlaceholder,
                        ]}
                      >
                        <Play size={20} color="#666" />
                      </View>
                    )}
                    <View style={styles.trackInfo}>
                      <Text style={styles.trackTitle} numberOfLines={1}>
                        {audio.title}
                      </Text>
                      <Text style={styles.trackArtist} numberOfLines={1}>
                        {audio.artist}
                      </Text>
                    </View>
                  </View>
                  <TouchableOpacity
                    style={styles.playButton}
                    onPress={() => handleTrackPress(audio, index)}
                  >
                    <Play size={20} color="#1DB954" fill="#1DB954" />
                  </TouchableOpacity>
                </TouchableOpacity>
              ))}
            </ScrollView>
          )}
        </SafeAreaView>
      </LinearGradient>

      <MiniPlayer />
    </View>
  );
};

export default CategoryScreen;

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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSpacer: {
    width: 44,
  },
  shuffleButton: {
    padding: 10,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  errorText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  errorSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 32,
  },
  scrollContentWithPlayer: {
    paddingBottom: 96,
  },
  trackItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 8,
    marginBottom: 8,
  },
  trackLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  trackImage: {
    width: 56,
    height: 56,
    borderRadius: 8,
  },
  trackImagePlaceholder: {
    backgroundColor: '#282828',
    justifyContent: 'center',
    alignItems: 'center',
  },
  trackInfo: {
    flex: 1,
    marginLeft: 12,
    marginRight: 12,
  },
  trackTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  trackArtist: {
    fontSize: 14,
    color: '#b3b3b3',
  },
  playButton: {
    padding: 8,
  },
  playAllContainer: {
    marginBottom: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  playAllButton: {
    borderRadius: 24,
    overflow: 'hidden',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  playAllGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  playAllText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  trackCount: {
    color: '#b3b3b3',
    fontSize: 14,
    fontWeight: '600',
  },
});
