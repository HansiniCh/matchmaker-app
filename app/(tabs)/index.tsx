import { useState } from 'react';
import { ActivityIndicator, Keyboard, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [mood, setMood] = useState('');
  const [movies, setMovies] = useState('');
  const [loading, setLoading] = useState(false);
  
  const API_KEY = 'AIzaSyCICBlF8dW2n0C9LpE5n3K7s2_YtWL6jIg';

  const surpriseMoods = [
    "A chaotic comedy about a very wealthy family",
    "A 90s nostalgic feel-good movie",
    "A mind-bending sci-fi with a happy ending",
    "A cozy mystery set in a big mansion",
    "An underdog sports story that's actually funny"
  ];

const findMovies = async (forcedMood?: string) => {
    const finalMood = forcedMood || mood;
    if (!finalMood) return;

    setLoading(true);
    setMovies('');
    Keyboard.dismiss();

    try {
      // 1. We MUST use 'POST' to send the mood data to Google
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`, {
        method: 'POST', 
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `You are a movie expert. Based on this mood: "${finalMood}", suggest exactly 3 movies. Format: 1. Title (Year) - Pitch.`
            }]
          }]
        })
      });

      const data = await response.json();
      
      if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
        setMovies(data.candidates[0].content.parts[0].text.trim());
      } else {
        // This helps us see if the API itself returned an error (like a bad key)
        console.log("API Response Error:", JSON.stringify(data));
        setMovies("AI is busy! Try one more time.");
      }
    } catch (error) {
      // This is the error you saw on your phone!
      console.log("Network/Syntax Error:", error);
      setMovies("Connection error. Check your code or internet!");
    }
    setLoading(false);
  };

  const handleSurprise = () => {
    const randomMood = surpriseMoods[Math.floor(Math.random() * surpriseMoods.length)];
    setMood(randomMood);
    findMovies(randomMood);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🍿 Matchmaker <Text style={{color: '#E50914'}}>Pro</Text></Text>
      
      <TextInput
        style={styles.input}
        placeholder="How are we feeling tonight?"
        placeholderTextColor="#888"
        value={mood}
        onChangeText={setMood}
        multiline
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.button} onPress={() => findMovies()}>
          <Text style={styles.buttonText}>Find ✨</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button, styles.surpriseButton]} onPress={handleSurprise}>
          <Text style={styles.buttonText}>🎲</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={[styles.button, styles.resetButton]} onPress={() => {setMood(''); setMovies('');}}>
          <Text style={styles.buttonText}>🗑️</Text>
        </TouchableOpacity>
      </View>

      {loading && <ActivityIndicator size="large" color="#E50914" style={{ marginTop: 20 }} />}

      {movies ? (
        <ScrollView style={styles.resultScroll}>
          <View style={styles.resultBox}>
            <Text style={styles.resultText}>{movies}</Text>
          </View>
        </ScrollView>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', alignItems: 'center', paddingTop: 80, paddingHorizontal: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 25, color: '#fff' },
  input: { width: '100%', backgroundColor: '#1E1E1E', padding: 18, borderRadius: 15, borderWidth: 1, borderColor: '#333', minHeight: 120, fontSize: 16, color: '#fff', textAlignVertical: 'top' },
  buttonRow: { flexDirection: 'row', marginTop: 20, gap: 10 },
  button: { backgroundColor: '#E50914', padding: 15, borderRadius: 15, flex: 3, alignItems: 'center', justifyContent: 'center' },
  surpriseButton: { backgroundColor: '#DAA520', flex: 1 },
  resetButton: { backgroundColor: '#333', flex: 1 },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  resultScroll: { width: '100%', marginTop: 25 },
  resultBox: { padding: 22, backgroundColor: '#1E1E1E', borderRadius: 15, borderWidth: 1, borderColor: '#333', marginBottom: 50 },
  resultText: { fontSize: 16, lineHeight: 26, color: '#ddd' }
});