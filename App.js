import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { View, Text, StyleSheet, Image, FlatList, Modal, Pressable, ScrollView } from 'react-native';

const animeList = [
  {
    id: '1',
    title: 'Naruto',
    image: require('./assets/images/naruto.png'),
    history: 'Naruto is a Japanese manga series written and illustrated by Masashi Kishimoto, serialized in Weekly Shonen Jump from 1999 to 2014. It follows Naruto Uzumaki, a young ninja from the Hidden Leaf Village who dreams of becoming Hokage, the leader of his village, while carrying the spirit of a powerful nine-tailed fox sealed within him. The series was adapted into a long-running anime and became one of the best-selling manga franchises of all time, popularizing shonen anime worldwide.',
  },
  {
    id: '2',
    title: 'One Piece',
    image: require('./assets/images/onepiece.png'),
    history: 'One Piece is a manga created by Eiichiro Oda that began serialization in 1997 and is still ongoing, making it one of the longest-running and best-selling manga series in history. It follows Monkey D. Luffy and his pirate crew, the Straw Hat Pirates, as they sail the Grand Line searching for the legendary treasure known as "One Piece" in order for Luffy to become the Pirate King. Its anime adaptation has aired since 1999 and has a massive global fanbase.',
  },
  {
    id: '3',
    title: 'Dragon Ball',
    image: require('./assets/images/dragonball.png'),
    history: 'Dragon Ball is a manga series created by Akira Toriyama, first published in 1984, which follows the adventures of Son Goku from childhood to adulthood as he trains in martial arts and defends Earth against powerful enemies. The franchise later expanded into Dragon Ball Z and Dragon Ball Super, introducing iconic transformations such as the Super Saiyan form. It is widely credited with shaping the modern shonen genre and influencing countless anime and video games that followed.',
  },
  {
    id: '4',
    title: 'Attack on Titan',
    image: require('./assets/images/attackontitan.png'),
    history: 'Attack on Titan (Shingeki no Kyojin) is a manga written and illustrated by Hajime Isayama, serialized from 2009 to 2021. Set in a world where humanity lives inside walled cities to protect itself from giant humanoid creatures called Titans, the story follows Eren Yeager and his friends as they uncover dark secrets about their world and fight for survival. Its anime adaptation, which began in 2013, is praised for its intense storytelling and complex themes of freedom and sacrifice',
  },
  {
    id: '5',
    title: 'My Hero Academia',
    image: require('./assets/images/myheroacademia.png'),
    history: 'My Hero Academia (Boku no Hero Academia) is a manga by Kohei Horikoshi, serialized since 2014, set in a world where most people are born with superpowers called "Quirks." It follows Izuku Midoriya, a boy born without a Quirk who is granted power by the world\'s greatest hero, All Might, and enrolls in a prestigious hero academy to train and become a hero himself. The series has become one of the most popular modern shonen anime, known for its themes of perseverance and heroism',
  },
  {
    id: '6',
    title: 'Demon Slayer',
    image: require('./assets/images/demonslayer.png'),
    history: 'Demon Slayer (Kimetsu no Yaiba) is a manga by Koyoharu Gotouge, serialized from 2016 to 2020, set in Taisho-era Japan. It follows Tanjiro Kamado, who becomes a demon slayer after his family is killed and his sister Nezuko is turned into a demon, in order to find a cure for her and avenge his family. Its 2019 anime adaptation by Ufotable became a global phenomenon, celebrated for its stunning animation quality and emotional storytelling.',
  },
];

export default function App() {
  const [isModalVisible, setIsModalVisible] = useState(false);
  // Track the actual anime object that is selected
  const [selectedAnime, setSelectedAnime] = useState(null); 

  const handleOpenModal = (anime) => {
    setSelectedAnime(anime);
    setIsModalVisible(true);
  };

  const handleCloseModal = () => {
    setIsModalVisible(false);
    setSelectedAnime(null);
  };

  const renderCard = ({ item }) => (
    // 1. We wrap the entire card in a Pressable
    <Pressable style={styles.gridItem} onPress={() => handleOpenModal(item)}>
      <Image source={item.image} style={styles.image} />
      <Text style={styles.itemTitle}>{item.title}</Text>
      <Text style={styles.itemDesc} numberOfLines={2}>{item.history}</Text>
    </Pressable>
  );

  return (
    <View style={styles.main}>
      <Text style={styles.title}>Popular anime</Text>

      <FlatList
        data={animeList}
        renderItem={renderCard}
        keyExtractor={(item) => item.id}
        numColumns={2} 
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContainer}
      />

      {/* 2. The Modal Component */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true} // Allows us to see the darkened background behind the modal card
        onRequestClose={handleCloseModal} // Handles Android hardware back button
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            
            {/* Render the details only if an anime is actually selected */}
            {selectedAnime && (
              <ScrollView showsVerticalScrollIndicator={false}>
                <Image source={selectedAnime.image} style={styles.modalImage} />
                <Text style={styles.modalTitle}>{selectedAnime.title}</Text>
                <Text style={styles.modalDesc}>{selectedAnime.history}</Text>
              </ScrollView>
            )}

            {/* Close Button */}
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
    backgroundColor: "#FDF6E2",
    padding: 15,
    paddingTop: 60,
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: "#FF007F",
    marginBottom: 20,
    textAlign: 'center'
  },
  listContainer: {
    paddingBottom: 40,
  },
  row: {
    justifyContent: "space-between", 
  },
  gridItem: {
    width: "48%",                  
    backgroundColor: "#fff",       
    borderRadius: 12,
    padding: 10,
    marginBottom: 15,              
    alignItems: "center",
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2, 
  },
  image: {
    width: "100%",                  
    height: 120,
    resizeMode: 'cover',          
    marginBottom: 8,
    borderRadius: 8
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
    textAlign: 'center'
  },
  itemDesc: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
    lineHeight: 16
  },

  /* MODAL STYLES */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)", // Dark semi-transparent background
    justifyContent: "center",
    alignItems: "center",
    padding: 20
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 20,
    width: "100%",
    maxHeight: "80%", // Prevents the modal from overflowing the screen on smaller devices
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5
  },
  modalImage: {
    width: "100%",
    height: 250,
    borderRadius: 12,
    resizeMode: "cover",
    marginBottom: 15
  },
  modalTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#333",
    marginBottom: 10,
  },
  modalDesc: {
    fontSize: 15,
    color: "#555",
    lineHeight: 22,
    marginBottom: 20
  },
  closeButton: {
    backgroundColor: "#FF007F",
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