import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { View, Text, StyleSheet, Image, Modal, Pressable, ScrollView } from 'react-native';

// Samsung Phones Data
const samsungPhoneList = [
  {
    id: '1',
    title: 'Galaxy S24 Ultra',
    image: require('./assets/images/s24ultra.png'),
    history: 'The Samsung Galaxy S24 Ultra is Samsung flagship smartphone featuring an integrated S Pen, a titanium frame, and deep Galaxy AI integration. Powered by the Snapdragon 8 Gen 3 for Galaxy, it boasts a 200MP main camera and a flat 6.8-inch Dynamic AMOLED 2X display with anti-reflective Corning Gorilla Armor.',
  },
  {
    id: '2',
    title: 'Galaxy Z Fold 6',
    image: require('./assets/images/zfold6.png'),
    history: 'The Galaxy Z Fold 6 represents Samsung top-tier book-style foldable smartphone. Designed for productivity, it features a lightweight hinge, dual AMOLED displays, multi-window multitasking, S Pen support, and enhanced durability with Armor Aluminum and IP48 water resistance.',
  },
  {
    id: '3',
    title: 'Galaxy Z Flip 6',
    image: require('./assets/images/zflip6.png'),
    history: 'The Galaxy Z Flip 6 is a compact, pocket-sized clamshell foldable phone. It features a customizable FlexWindow outer display for quick notifications and widgets, an upgraded 50MP camera system, interactive FlexCam hands-free photos, and a long-lasting battery.',
  },
  {
    id: '4',
    title: 'Galaxy S23 FE',
    image: require('./assets/images/s23fe.png'),
    history: 'The Galaxy S23 FE (Fan Edition) brings premium flagship features to a more accessible price point. It includes a sleek glass-and-aluminum design, a vibrant 120Hz display, high-performance cameras, and IP68 dust and water resistance.',
  },
  {
    id: '5',
    title: 'Galaxy A55 5G',
    image: require('./assets/images/a55.png'),
    history: 'The Galaxy A55 5G is Samsung premium mid-range offering, featuring a metal frame, key island button layout, and Gorilla Glass Victus+. It delivers flagship-like build quality, a 50MP camera with Nightography, and up to four years of Android OS updates.',
  },
  {
    id: '6',
    title: 'Galaxy A35 5G',
    image: require('./assets/images/a35.png'),
    history: 'The Galaxy A35 5G provides a balance of performance and value, offering a 6.6-inch Super AMOLED 120Hz screen, Knox Vault security, and a 5,000mAh battery for multi-day battery life.',
  },
];

export default function App() {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedPhone, setSelectedPhone] = useState(null); 

  const handleOpenModal = (phone) => {
    setSelectedPhone(phone);
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setSelectedPhone(null);
  };

  return (
    <View style={styles.main}>
      <Text style={styles.title}>Samsung Phones</Text>

      {/* Grid holding the phone cards */}
      <ScrollView contentContainerStyle={styles.listContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>

          {/* Dynamic mapping of phone list to display card details */}
          {samsungPhoneList.map((phone) => (
            <Pressable 
              key={phone.id} 
              style={styles.gridItem} 
              onPress={() => handleOpenModal(phone)}
            >
              <Image source={phone.image} style={styles.image} />
              <Text style={styles.itemTitle}>{phone.title}</Text>
              <Text style={styles.itemDesc} numberOfLines={2}>{phone.history}</Text>
            </Pressable>
          ))}

        </View>
      </ScrollView>

      {/* Modal Component */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={handleCloseModal} 
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {selectedPhone && (
              <ScrollView showsVerticalScrollIndicator={false}>
                <Image source={selectedPhone.image} style={styles.modalImage} />
                <Text style={styles.modalTitle}>{selectedPhone.title}</Text>
                <Text style={styles.modalDesc}>{selectedPhone.history}</Text>
              </ScrollView>
            )}

            <Pressable style={styles.closeButton} onPress={handleCloseModal}>
              <Text style={styles.closeButtonText}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  main: {
    backgroundColor: "#F4F6F9",
    padding: 15,
    paddingTop: 60,
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: "#1428A0",
    marginBottom: 20,
    textAlign: 'center'
  },
  listContainer: {
    paddingBottom: 40,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  gridItem: {
    width: "48%",                  
    backgroundColor: "#fff",       
    borderRadius: 12,
    padding: 10,
    marginBottom: 15,              
    alignItems: "center",
  },
  image: {
    width: "100%",                  
    height: 120,
    resizeMode: 'contain',       
    marginBottom: 8,
    borderRadius: 8
  },
  itemTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#111',
    marginBottom: 4,
    textAlign: 'center'
  },
  itemDesc: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    lineHeight: 16
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    width: "100%",
    maxHeight: "80%",
    elevation: 5
  },
  modalImage: {
    width: "100%",
    height: 250,
    borderRadius: 12,
    resizeMode: "contain",
    marginBottom: 15
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
    marginBottom: 10,
  },
  modalDesc: {
    fontSize: 15,
    color: "#444",
    lineHeight: 22,
    marginBottom: 20
  },
  closeButton: {
    backgroundColor: "#1428A0",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10
  },
  closeButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600"
  }
});