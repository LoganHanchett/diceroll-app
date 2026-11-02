import { useState } from 'react';
import { Alert, Image, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { d20Images, d6Images } from '../data/diceImages';

// Display
export default function HomeScreen() {
  {/* state for the dice roll value */}
  const [roll, setRoll] = useState(20);
  /* state for the type of dice */
  const [diceType, setDiceType] = useState(20);
  /* chooses the collection of images*/
  const currentImages = diceType === 6 ? d6Images : d20Images;
  /* chooses the specific image for the current roll */
  const currentImage = currentImages[roll as keyof typeof currentImages];
  /* state for the menu visibility */
  const [menuVisible, setMenuVisible] = useState(false);
  /* function to select a dice type */
  function selectDice(sides: number) {
    setDiceType(sides);
    setRoll(sides);
    setMenuVisible(false);
  }

  return (
    <View style={styles.container}>
      {/* background image */}
      <Image
        source={require('C:/Users/hanch/diceroll-app/assets/images/background.png')}
        style={styles.background}
      />

      {/* dice image */}
      <Image
        source={currentImage}
        style={styles.diceImage}
        resizeMode="contain"
      />

      {/* roll dice button */}
      <Pressable
        style={styles.rerollButton}
        onPress={() => {
          const newRoll = Math.floor(Math.random() * diceType) + 1;
          setRoll(newRoll);
          Alert.alert('Reroll', `You rolled a ${newRoll}!`);
        }}
      >
        <Image
          source={require('C:/Users/hanch/diceroll-app/assets/images/rerollButton.png')}
          style={{ width: '100%', height: '100%' }}
          resizeMode="contain"
        />
      </Pressable>
      
      {/* change dice button */}
      <Pressable
        style={styles.changeDiceButton}
        onPress={() => setMenuVisible(true)}
      >
        <Image
          source={require('C:/Users/hanch/diceroll-app/assets/images/changeDiceButton.png')}
          style={{ width: '100%', height: '100%' }}
          resizeMode="contain"
        />
      </Pressable>

      {/* change dice menu */}
      <Modal
        visible={menuVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setMenuVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Choose Your Dice</Text>

            <Pressable onPress={() => selectDice(6)}>
              <Text style={styles.modalOption}>D6</Text>
            </Pressable>

            <Pressable onPress={() => selectDice(20)}>
              <Text style={styles.modalOption}>D20</Text>
            </Pressable>

            <Pressable onPress={() => setMenuVisible(false)}>
              <Text style={styles.modalOption}>Cancel</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    width: '100%',
    height: '100%'
  },
  changeDiceButton: {
    position: 'absolute',
    top: '10%',
    alignSelf: 'center',
    width: 160,
    height: 85,
    resizeMode: 'contain',
  },
  diceImage: {
    position: 'absolute',
    top: '40%',
    alignSelf: 'center',
    width: 200,
    height: 200,
  },
  rerollButton: {
    position: 'absolute',
    bottom: '20%',
    alignSelf: 'center',
    width: 300,
    height: 100,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#E8DFC5',
    padding: 30,
    borderRadius: 16,
    width: '80%',
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3B4F48',
    marginBottom: 20,
  },
  modalOption: {
    fontSize: 22,
    color: '#3B4F48',
    padding: 15,
  },
});
