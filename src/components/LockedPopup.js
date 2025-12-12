import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Lock } from 'lucide-react-native';

const LockedPopup = ({ visible, setVisible, navigation }) => {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={() => setVisible(false)}
    >
      <View style={styles.modalWrapper}>
        {/* Gradient Background (To match your screens) */}
        <LinearGradient
          colors={['#1DB954', '#1a1a1a', '#121212']}
          locations={[0, 0.25, 0.6]}
          style={styles.modalCard}
        >
          <View style={styles.iconWrap}>
            <Lock size={40} color="#1DB954" />
          </View>

          <Text style={styles.title}>Premium Content Locked</Text>

          <Text style={styles.subtitle}>
            This track is available only for members. Unlock to continue
            listening.
          </Text>

          {/* Buttons */}
          <View style={styles.btnRow}>
            <TouchableOpacity
              style={styles.closeBtn}
              onPress={() => setVisible(false)}
            >
              <Text style={styles.closeBtnText}>Close</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => {
                setVisible(false);
                navigation.navigate('MemberShip');
              }}
            >
              <Text style={styles.primaryBtnText}>Get Membership</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>
    </Modal>
  );
};

export default LockedPopup;

const styles = StyleSheet.create({
  modalWrapper: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.65)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalCard: {
    width: '85%',
    paddingVertical: 30,
    paddingHorizontal: 20,
    borderRadius: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1DB95430',
  },

  iconWrap: {
    backgroundColor: '#1a1a1a',
    padding: 20,
    borderRadius: 50,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#1DB95430',
  },

  title: {
    fontSize: 22,
    color: '#fff',
    fontWeight: '700',
    marginBottom: 10,
    textAlign: 'center',
  },

  subtitle: {
    color: '#ccc',
    fontSize: 14,
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 20,
  },

  btnRow: {
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'space-between',
    marginTop: 10,
  },

  closeBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#555',
    marginRight: 10,
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },

  closeBtnText: {
    color: '#ccc',
    fontWeight: '600',
  },

  primaryBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    backgroundColor: '#1DB954',
    marginLeft: 10,
    alignItems: 'center',
  },

  primaryBtnText: {
    color: '#121212',
    fontWeight: '700',
  },
});
