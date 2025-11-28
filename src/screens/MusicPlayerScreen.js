import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  StatusBar,
  Platform,
  Animated,
} from 'react-native';
import { LinearGradient } from 'react-native-linear-gradient';
import {
  ChevronDown,
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Repeat,
  Repeat1,
  Shuffle,
} from 'lucide-react-native';
import Slider from '@react-native-community/slider';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

function formatTime(ms) {
  const totalSeconds = Math.floor(ms);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export default function PlayerScreenSkeleton() {

  // ------------------------------------------------------
  // DUMMY TRACK DATA
  // ------------------------------------------------------
  const [currentTrack] = useState({
    title: 'Dawn Chorus',
    artist: 'Thom Yorke',
    artwork: 'https://picsum.photos/700/700?random=11',
    duration: 306, // in seconds
    category: 'Ambient',
  });

  // ------------------------------------------------------
  // LOCAL PLAYER STATE
  // ------------------------------------------------------
  const [isPlaying, setIsPlaying] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState(0); // 0: off, 1: all, 2: one
  const [position, setPosition] = useState(0);
  const [scaleAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, {
          toValue: 1.05,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(scaleAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  const toggleRepeat = () => {
    setRepeatMode((prev) => (prev + 1) % 3);
  };

  const getRepeatIcon = () => {
    switch (repeatMode) {
      case 2:
        return <Repeat1 size={28} color="#1DB954" />;
      case 1:
        return <Repeat size={28} color="#1DB954" />;
      default:
        return <Repeat size={28} color="#b3b3b3" />;
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <LinearGradient colors={['#1a1a1a', '#121212', '#000']} style={styles.gradient}>
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={() => {}} style={styles.closeButton}>
              <ChevronDown size={32} color="#fff" />
            </TouchableOpacity>
            <Text style={styles.headerCategory}>{currentTrack.category}</Text>
            <View style={{ width: 32 }} />
          </View>

          {/* ARTWORK */}
          <View style={styles.artworkContainer}>
            <Animated.View
              style={[
                styles.artworkWrapper,
                { transform: [{ scale: isPlaying ? scaleAnim : 1 }] },
              ]}
            >
              <Image
                source={{ uri: currentTrack.artwork }}
                style={styles.artwork}
              />
            </Animated.View>
          </View>

          {/* TEXT INFO */}
          <View style={styles.infoContainer}>
            <Text style={styles.title}>{currentTrack.title}</Text>
            <Text style={styles.artist}>{currentTrack.artist}</Text>
          </View>

          {/* PROGRESS BAR */}
          <View style={styles.progressContainer}>
            <Slider
              style={styles.slider}
              minimumValue={0}
              maximumValue={currentTrack.duration}
              value={position}
              onValueChange={(v) => setPosition(v)}
              minimumTrackTintColor="#1DB954"
              maximumTrackTintColor="#404040"
              thumbTintColor="#1DB954"
            />

            <View style={styles.timeContainer}>
              <Text style={styles.timeText}>{formatTime(position)}</Text>
              <Text style={styles.timeText}>{formatTime(currentTrack.duration)}</Text>
            </View>
          </View>

          {/* CONTROLS */}
          <View style={styles.controlsContainer}>
            {/* Shuffle */}
            <TouchableOpacity style={styles.smallControlButton} onPress={() => setIsShuffled(!isShuffled)}>
              <Shuffle size={24} color={isShuffled ? '#1DB954' : '#b3b3b3'} />
            </TouchableOpacity>

            {/* Back | Play/Pause | Next */}
            <View style={styles.mainControls}>
              <TouchableOpacity style={styles.mainControlButton}>
                <SkipBack size={36} color="#fff" />
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.playButton}
                onPress={() => setIsPlaying(!isPlaying)}
              >
                {isPlaying ? (
                  <Pause size={40} color="#000" />
                ) : (
                  <Play size={40} color="#000" />
                )}
              </TouchableOpacity>

              <TouchableOpacity style={styles.mainControlButton}>
                <SkipForward size={36} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* Repeat */}
            <TouchableOpacity style={styles.smallControlButton} onPress={toggleRepeat}>
              {getRepeatIcon()}
            </TouchableOpacity>
          </View>
        </View>
      </LinearGradient>
    </View>
  );
}

// ------------------------------------------------------
// STYLES
// ------------------------------------------------------
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },
  gradient: { flex: 1 },
  content: { flex: 1, paddingHorizontal: 24 },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  closeButton: { padding: 4 },
  headerCategory: {
    color: '#b3b3b3',
    fontSize: 12,
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },

  artworkContainer: {
    alignItems: 'center',
    paddingVertical: 32,
    flex: 1,
  },
  artworkWrapper: {
    width: SCREEN_WIDTH - 80,
    aspectRatio: 1,
    borderRadius: 12,
    overflow: 'hidden',
  },
  artwork: { width: '100%', height: '100%' },

  infoContainer: { alignItems: 'center', paddingVertical: 24 },
  title: { color: '#fff', fontSize: 28, fontWeight: 'bold', textAlign: 'center' },
  artist: { color: '#b3b3b3', fontSize: 18 },

  progressContainer: { paddingVertical: 8 },
  slider: { width: '100%' },
  timeContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  timeText: { color: '#b3b3b3', fontSize: 12 },

  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 24,
  },
  smallControlButton: { padding: 8 },
  mainControls: { flexDirection: 'row', alignItems: 'center', gap: 24 },
  playButton: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: '#1DB954',
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainControlButton: { padding: 8 },
});
