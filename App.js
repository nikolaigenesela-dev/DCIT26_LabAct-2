import { StyleSheet, Text, View } from 'react-native';

// You can import supported modules from npm
import { Card } from 'react-native-paper';

// or any files within the Snack
import AssetExample from './components/AssetExample';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.paragraph}>
        Student Profile
      </Text>
       <Text style={styles.name}>Name: Nikolai Genesela</Text>
       <Text style={styles.name}>Age: 21</Text>
       <Text style={styles.name}>Course/Year/Section: BSCS 3-4</Text>
       <Text style={styles.name}>About me: I am a student who likes to read and play video games</Text>
       <Text style={styles.name}>Achievements: Professional Sleeping Tournament Finalist</Text>
       <Text style={styles.name}>Skills: Good Body Coordination and Reflexes</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#65d6ed',
    padding: 10,
    width: '100%',
    borderWidth: 10,
    borderColor: '#263069',
    borderRadius: 10,
    borderStyle: 'solid',
  },
  paragraph: {
    margin: 24,
    fontSize: 35,
    fontWeight: 'bold',
    textAlign: 'center',
    fontFamily: 'times new roman',
    color: '#1a4080',
    
  },
    name: {
    fontSize: 15,
    fontFamily: 'monospace',
    fontWeight: 'bold',
    color: '#1a5276',
    fontStyle: 'italic',
    width: '100%',
    marginVertical: 10,
    padding: 5,
    borderWidth: 2,
    borderColor: '#3498db',
    borderRadius: 10,
    borderStyle: 'dotted',
  },

  
});
