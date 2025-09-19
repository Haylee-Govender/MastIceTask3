
import React, { useState } from "react";
import { View, StyleSheet } from "react-native";
import { HomeScreen } from "./screens/HomeScreen";
import {MovieScreen }from "./screens/MovieScreen";

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<"home" | "movie">("home");

  return (
    <View style={styles.container}>
      {currentScreen === "home" ? (
        <HomeScreen onSuccess={() => setCurrentScreen("movie")} />
      ) : (
        <MovieScreen />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: "100%",
    height: "100%",
    backgroundColor: "#f0f8ff",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default App;
