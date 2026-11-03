import { setAudioModeAsync, useAudioPlayer } from 'expo-audio';
import { useEffect, useState } from 'react';
import { Image, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { d20Images, d6Images } from '../data/diceImages';


// Display
export default function HomeScreen() {

  useEffect(() => {
  async function setupAudio() {
    try {
      await setAudioModeAsync({
        playsInSilentMode: true,
      });
      console.log('Audio setup successful');
    } catch (error) {
      console.log('Audio setup failed:', error);
    }
  }

  void setupAudio();
}, []);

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
    void playButtonSound();
    setDiceType(sides);
    setRoll(sides);
    setMenuVisible(false);
  }
  /* audio player for the dice roll sound */
  const diceSound = useAudioPlayer(
    require('../../assets/sounds/diceRoll.mp3')
  );
  /* audio player for the button press sound */
  const buttonSound = useAudioPlayer(
    require('../../assets/sounds/buttonPress.mp3')
  );
  /* function to play the dice roll sound */
  async function playDiceSound() {
    await diceSound.seekTo(0);
    diceSound.play();
  }
  /* function to play the button press sound */
  async function playButtonSound() {
    await buttonSound.seekTo(0);
    buttonSound.play();
  }
  function rollDice() {
    void playDiceSound();

    const newRoll = Math.floor(Math.random() * diceType) + 1;
    setRoll(newRoll);
  }

  return (
    <View style={styles.container}>
      {/* background image */}
      <Image
        source={require('../../assets/images/background.png')}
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
        style={({ pressed }) => [
          styles.rerollButton,
          styles.buttonShadow,
          {
            transform: [
              { translateY: pressed ? 4 : 0 },
              { scale: pressed ? 0.97 : 1 },
            ],
            opacity: pressed ? 0.9 : 1,
          },
        ]}
        onPress={rollDice}
      >
        <Image
          source={require('../../assets/images/rerollButton.png')}
          style={{ width: '100%', height: '100%' }}
          resizeMode="contain"
        />
      </Pressable>
      
      {/* change dice button */}
      <Pressable
        style={({ pressed }) => [
        styles.changeDiceButton,
        styles.buttonShadow,
        {
          transform: [
            { translateY: pressed ? 4 : 0 },
            { scale: pressed ? 0.97 : 1 },
          ],
          opacity: pressed ? 0.9 : 1,
        },
      ]}
        onPress={() => {
          void playButtonSound();
          setMenuVisible(true);
        }}
      >
        <Image
          source={require('../../assets/images/changeDiceButton.png')}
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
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
  buttonShadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
  },
});
