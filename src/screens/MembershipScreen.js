import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { MessageCircle } from 'lucide-react-native';

const PaymentScreen = ({ navigation }) => {
  const amount = 1499;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <LinearGradient
        colors={['#1DB954', '#1a1a1a', '#121212']}
        style={styles.gradient}
        locations={[0, 0.3, 0.55]}
      >
        <SafeAreaView style={styles.safeArea}>
          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
          >
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.screenTitle}>Complete Your Payment</Text>
            </View>

            {/* AMOUNT BOX */}
            <LinearGradient
              colors={['#1DB954', '#1a1a1a']}
              style={styles.amountBox}
              locations={[0, 0.8]}
            >
              <Text style={styles.amountLabel}>Amount to Pay</Text>
              <Text style={styles.amountValue}>₹ {amount}</Text>
              <Text style={styles.payUsing}>
                Pay using UPI / PhonePe / GPay
              </Text>
            </LinearGradient>

            {/* QR CODE SECTION */}
            <View style={styles.section}>
              <LinearGradient
                colors={['#282828', '#1a1a1a']}
                style={styles.qrCard}
              >
                <Image
                  source={require('../util/payment.jpeg')}
                  style={styles.qrImage}
                />
                <Text style={styles.scanText}>Scan QR using any UPI app</Text>
              </LinearGradient>
            </View>

            {/* BANK DETAILS */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Bank Details</Text>

              <View style={styles.bankCard}>
                <View style={styles.row}>
                  <Text style={styles.label}>Account Holder:</Text>
                  <Text style={styles.value}>Ashish Nagar</Text>
                </View>
                <View style={styles.row}>
                  <Text style={styles.label}>Account Number:</Text>
                  <Text style={styles.value}>123456789012</Text>
                </View>
                <View style={styles.row}>
                  <Text style={styles.label}>IFSC Code:</Text>
                  <Text style={styles.value}>HDFC0001234</Text>
                </View>
                <View style={styles.row}>
                  <Text style={styles.label}>UPI ID:</Text>
                  <Text style={styles.value}>yourupi@bank</Text>
                </View>
              </View>
            </View>

            {/* INSTRUCTIONS */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Payment Instructions</Text>

              <View style={styles.instructionsCard}>
                <Text style={styles.instruction}>
                  • After payment, take a screenshot
                </Text>
                <Text style={styles.instruction}>• Ping us on WhatsApp</Text>
                <Text style={styles.instruction}>
                  • Your access will activate in{' '}
                  <Text style={styles.highlight}>5–10 minutes</Text>
                </Text>
              </View>
            </View>

            {/* WHATSAPP BUTTON */}
            <TouchableOpacity style={styles.whatsappBtn}>
              <MessageCircle size={22} color="#fff" />
              <Text style={styles.whatsappText}>Ping us on WhatsApp</Text>
            </TouchableOpacity>
          </ScrollView>
        </SafeAreaView>
      </LinearGradient>
    </View>
  );
};

export default PaymentScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },

  gradient: { flex: 1 },

  safeArea: { flex: 1 },

  scrollView: { flex: 1 },

  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
  },

  screenTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#fff',
  },

  /* AMOUNT BOX */
  amountBox: {
    marginHorizontal: 20,
    marginTop: 20,
    padding: 20,
    borderRadius: 16,
    alignItems: 'center',
  },
  amountLabel: { color: '#fff', fontSize: 14, opacity: 0.8 },
  amountValue: {
    color: '#fff',
    fontSize: 36,
    fontWeight: '800',
    marginVertical: 4,
  },
  payUsing: { color: '#cfcfcf', fontSize: 13, marginTop: 4 },

  /* QR CARD */
  section: { marginTop: 24, paddingHorizontal: 20 },

  qrCard: {
    padding: 20,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  qrImage: { width: 220, height: 220 },

  scanText: {
    color: '#fff',
    marginTop: 10,
    fontSize: 14,
    opacity: 0.8,
  },

  /* BANK DETAILS */
  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 16,
  },

  bankCard: {
    backgroundColor: '#1a1a1a',
    padding: 16,
    borderRadius: 12,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  label: { color: '#fff', fontWeight: '600' },

  value: { color: '#aaa' },

  /* INSTRUCTIONS */
  instructionsCard: {
    backgroundColor: '#1a1a1a',
    padding: 16,
    borderRadius: 12,
  },

  instruction: { color: '#ccc', marginBottom: 5 },

  highlight: { color: '#1DB954', fontWeight: '600' },

  /* WHATSAPP BUTTON */
  whatsappBtn: {
    marginTop: 30,
    marginBottom: 40,
    marginHorizontal: 20,
    backgroundColor: '#25D366',
    paddingVertical: 14,
    borderRadius: 50,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },

  whatsappText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
