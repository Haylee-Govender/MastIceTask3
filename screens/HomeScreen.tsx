import React, { useState } from "react";
import { View, Text, Image, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import movieBanner from "../assets/movie.jpg";

interface HomeScreenProps {
  onSuccess: () => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ onSuccess }) => {
  const [age, setAge] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const handleAgeSubmit = () => {
    const numAge = Number(age);
    if (isNaN(numAge) || age.trim() === "") {
      setMessage("❌ Please enter a valid number.");
      return;
    }
    if (numAge < 18) {
      setMessage("🚫 You are not allowed. Must be at least 18.");
    } else if (numAge >= 18 && numAge < 21) {
      setMessage("⚠️ You are 18 or older but not yet 21. Access limited.");
    } else {
      setMessage("");
      onSuccess();
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        {/* Full-width banner image */}
        <Image
          source={movieBanner}
          style={styles.bannerImage}
        />

        <View style={styles.gradientBackground}>
          <Text style={styles.title}>Welcome to our cinema!</Text>
          <Text style={styles.subtitle}>Your ultimate movie selection platform 🎥🍿</Text>

          <View style={styles.ageBox}>
            <Text style={styles.ageTitle}>🔑 Age Verification</Text>
            <TextInput
              placeholder="Enter your age"
              value={age}
              onChangeText={setAge}
              keyboardType="numeric"
              style={styles.input}
              placeholderTextColor="#888"
            />
            <TouchableOpacity style={styles.button} onPress={handleAgeSubmit}>
              <Text style={styles.buttonText}>Submit</Text>
            </TouchableOpacity>
            <Text style={styles.errorMessage}>{message}</Text>
          </View>

          <View style={styles.aboutBox}>
            <Text style={styles.aboutTitle}>About MovieHub</Text>
            <Text style={styles.aboutText}>
              Explore popular movies and select your favorite. Age verification ensures a safe experience.
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e6f2ff",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    width: "90%",
    maxWidth: 600,
    borderRadius: 15,
    overflow: "hidden",
    backgroundColor: "#fff",
    elevation: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },
  bannerImage: {
    width: "100%",
    height: 200,
    resizeMode: "cover",
  },
  gradientBackground: {
    padding: 20,
    backgroundColor: "#009f75",
  },
  title: {
    color: "#f5f5f5",
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 4,
  },
  subtitle: {
    color: "#f5f5f5",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 12,
  },
  ageBox: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginTop: 20,
    alignItems: "center",
  },
  ageTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  input: {
    padding: 8,
    borderRadius: 5,
    fontSize: 16,
    width: "80%",
    borderWidth: 1,
    borderColor: "#ccc",
    marginBottom: 10,
    backgroundColor: "#f9f9f9",
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 24,
    marginTop: 10,
    borderRadius: 5,
    backgroundColor: "#005719",
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  errorMessage: {
    color: "red",
    fontWeight: "bold",
    marginTop: 10,
    textAlign: "center",
  },
  aboutBox: {
    marginTop: 30,
    alignItems: "flex-start",
  },
  aboutTitle: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 6,
  },
  aboutText: {
    color: "white",
    fontSize: 16,
  },
});

export { HomeScreen };
