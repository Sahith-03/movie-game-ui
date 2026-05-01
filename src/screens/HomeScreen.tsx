import { View, Text, Button, StyleSheet, TextInput } from "react-native";
import { useState } from "react";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useGameStore } from "../store/gameStore";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const { createRoom, joinRoom } = useGameStore();
  const [roomId, setRoomId] = useState("");

  function handleQuickMatch() {
    const randomId = Math.random().toString(36).substring(2, 8);
    createRoom(randomId, "Player1");
    navigation.navigate("Game");
  }

  function handleJoinRoom() {
    if (!roomId) {
      alert("Please enter a Room ID");
      return;
    }
    joinRoom(roomId, "Player2");
    navigation.navigate("Game");
  }

  function handleCreateRoom() {
    const newRoomId = Math.random().toString(36).substring(2, 8).toUpperCase();
    createRoom(newRoomId, "Player1");
    navigation.navigate("Game");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎬 Movie Letter Game</Text>

      <Button title="Quick Match" onPress={handleQuickMatch} />
      <Button title="Create Room" onPress={handleCreateRoom} />
      <TextInput
        style={styles.input}
        placeholder="Enter Room ID"
        value={roomId}
        onChangeText={setRoomId}
      />
      <Button title="Join Room" onPress={handleJoinRoom} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    width: "80%",
    marginBottom: 10,
    borderRadius: 5,
  },
});
