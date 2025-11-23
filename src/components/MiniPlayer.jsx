import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Platform,
} from 'react-native';
import { Play, Pause, SkipForward } from 'lucide-react-native';
import LinearGradient from 'react-native-linear-gradient';
import { useState } from 'react';

const MiniPlayer = ({navigation}) => {
    const [isPlaying,setIsPlaying] = useState(false)
  return (
    <TouchableOpacity
    //   onPress={handlePlayerPress}
      activeOpacity={0.9}
      style={styles.container}
    >
      <LinearGradient colors={['#282828', '#1a1a1a']} style={styles.gradient}>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `58%` }]} />
        </View>
        <View style={styles.content}>
          {/* {currentTrack.artwork ? (
            <Image
              source={{ uri: currentTrack.artwork }}
              style={styles.artwork}
            />
          ) : ( */}
            <View style={[styles.artwork, styles.artworkPlaceholder]} />
          {/* )} */}

          <View style={styles.info}>
            <Text style={styles.title} numberOfLines={1}>
              {"currentTrack.title"}
            </Text>
            <Text style={styles.artist} numberOfLines={1}>
              {"currentTrack.artist"}
            </Text>
          </View>

          <View style={styles.controls}>
            <TouchableOpacity
              onPress={e => {
                e.stopPropagation();
                togglePlayPause();
              }}
              style={styles.controlButton}
            >
              {isPlaying ? (
                <Pause size={28} color="#fff" fill="#fff" />
              ) : (
                <Play size={28} color="#fff" fill="#fff" />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              onPress={e => {
                e.stopPropagation();
                skipToNext();
              }}
              style={styles.controlButton}
            >
              <SkipForward size={24} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

export default MiniPlayer;

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    ...Platform.select({
      web: {
        position: 'fixed',
      },
    }),
  },
  gradient: {
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    height: 64,
  },
  artwork: {
    width: 48,
    height: 48,
    borderRadius: 4,
  },
  artworkPlaceholder: {
    backgroundColor: '#333',
  },
  info: {
    flex: 1,
    marginLeft: 12,
    marginRight: 12,
  },
  title: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  artist: {
    color: '#b3b3b3',
    fontSize: 12,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  controlButton: {
    padding: 4,
  },
  progressBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: '#404040',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#1DB954',
  },
});
