import React, { useState } from "react";
import { View, Text, Image, TextInput, Button, ScrollView, StyleSheet, Dimensions } from "react-native";

interface Movie {
  title: string;
  imageUrl: any;
}

const movies: Movie[] = [
  { title: "Avatar", imageUrl: require("../assets/Avatar.jpg") },
  { title: "Avengers Endgame", imageUrl: require("../assets/Endgame.jpg") },
  { title: "F1", imageUrl: require("../assets/f1.jpg") },
  { title: "Five Feet Apart", imageUrl: require("../assets/FiveFeetApart.jpg") },
  { title: "Joker", imageUrl: require("../assets/Joker.jpg") },
  { title: "Kraven", imageUrl: require("../assets/kraven.jpg") },
  { title: "Madea's Destination Wedding", imageUrl: require("../assets/Madea.jpg") },
  { title: "Saiyaara", imageUrl: require("../assets/saiyaara.jpg") },
  { title: "The Amazing Spiderman", imageUrl: require("../assets/spiderman.jpg") },
  { title: "To All the Boys I've Loved Before", imageUrl: require("../assets/ToAll.jpg") },
];

const screenWidth = Dimensions.get("window").width;
const cardWidth = (screenWidth - 60) / 5;

export const MovieScreen: React.FC = () => {
  const [movieChoice, setMovieChoice] = useState("");
  const [message, setMessage] = useState("");

  const handleMovieSubmit = () => {
    const choice = Number(movieChoice);
    if (isNaN(choice) || movieChoice.trim() === "") {
      setMessage("❌ Please enter a valid number.");
      return;
    }
    if (choice < 1 || choice > movies.length) {
      setMessage(`❌ Please choose a number between 1 and ${movies.length}.`);
      return;
    }
    setMessage(`🎬 You chose: ${movies[choice - 1].title}! Enjoy your movie! 🍿`);
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator>
        <Text style={styles.header}>🎥 Choose Your Movie</Text>

        <View style={styles.grid}>
          {movies.map((movie, index) => (
            <View key={index} style={styles.card}>
              <Image source={movie.imageUrl} style={styles.image} resizeMode="cover" />
              <Text style={styles.title}>{index + 1}. {movie.title}</Text>
            </View>
          ))}
        </View>

        <View style={styles.inputContainer}>
          <TextInput
            placeholder={`Enter number (1-${movies.length})`}
            value={movieChoice}
            onChangeText={setMovieChoice}
            keyboardType="numeric"
            style={styles.input}
          />
          <Button title="Submit" onPress={handleMovieSubmit} color="#005e3fff" />
          <Text style={styles.message}>{message}</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    padding: 20,
    backgroundColor: "#ffffffff",
    width: "100%", 
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#0a8e7cff",
    marginBottom: 20,
    textAlign: "center",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
    marginBottom: 10,
  },
  card: {
    width: cardWidth,
    margin: 5,
    alignItems: "center",
  },
  image: {
    width: cardWidth,
    height: cardWidth * 1.5,
    borderRadius: 8,
  },
  title: {
    marginTop: 5,
    fontWeight: "bold",
    textAlign: "center",
    fontSize: 12,
  },
  inputContainer: {
    marginTop: 30,
    width: "100%",
    alignItems: "center",
    marginBottom: 50,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    width: "80%",
    padding: 10,
    marginBottom: 10,
  },
  message: {
    marginTop: 10,
    color: "green",
    fontWeight: "bold",
    textAlign: "center",
  },
});
