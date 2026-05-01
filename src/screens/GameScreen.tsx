import { View, Text, StyleSheet, Button } from "react-native";
import { useEffect } from "react";

import Timer from "../../components/Timer";
import Lives from "../../components/Lives";
import MovieInput from "../../components/MovieInput";
import { useGameStore } from "../store/gameStore";
import { socket } from "../services/socket";

export default function GameScreen() {
  const timeLeft = useGameStore((state) => state.timeLeft);
  const requiredLetter = useGameStore((state) => state.requiredLetter);
  const players = useGameStore((state) => state.players);
  const currentTurnIndex = useGameStore((state) => state.currentTurnIndex);
  const connect = useGameStore((state) => state.connect);
  const startGame = useGameStore((state) => state.startGame);
  const submitMovie = useGameStore((state) => state.submitMovie);
  const me = useGameStore((state) => state.me); // [NEW]
  const roomId = useGameStore((state) => state.roomId);
  const connected = useGameStore((state) => state.connected);
  const toastMessage = useGameStore((state) => state.toastMessage); // [NEW]

  useEffect(() => {
    connect();
  }, []);

  console.log("🖥️ UI timeLeft:", timeLeft);
  console.log("👤 ME:", me);
  console.log("👥 PLAYERS:", players);
  console.log("👑 Players[0]:", players[0]);

  const currentPlayer = players[currentTurnIndex];
  const isMyTurn = currentPlayer?.id === me; // [NEW]
  const isAdmin = players[0]?.id === me; // [NEW] Admin check
  console.log("🛡️ Is Admin:", isAdmin);

  const isGameStarted = useGameStore((state) => state.isGameStarted); // [NEW]


  return (
    <View style={styles.container}>
      {/* [NEW] Start Button - Admin Only */}
      {!isGameStarted && (
        <View style={{ marginBottom: 10 }}>
          {roomId && <Text style={styles.roomId}>Room ID: {roomId}</Text>}

          {!connected ? (
            <Text style={styles.waiting}>Connecting to server...</Text>
          ) : isAdmin ? (
            <Button title="Start Game" onPress={startGame} />
          ) : (
            <Text style={styles.waiting}>Waiting for host to start...</Text>
          )}
        </View>
      )}

      {/* Show Room ID even if game started, but maybe smaller? keeping it hiddden for now based on request */}

      <Timer timeLeft={timeLeft} />

      <Text style={styles.letter}>
        Required Letter: <Text style={styles.bold}>{requiredLetter}</Text>
      </Text>

      {currentPlayer && (
        <Text style={styles.turn}>
          Current Turn: {currentPlayer.name}
        </Text>
      )}

      <MovieInput
        onSubmit={submitMovie}
        disabled={!isMyTurn}
        requiredLetter={requiredLetter}
      />

      {/* Show MY lives, not current player's lives */}
      {players.find(p => p.id === me) && (
        <Lives lives={players.find(p => p.id === me)!.lives} />
      )}

      <Text style={{ marginTop: 10, color: connected ? "green" : "red" }}>
        {connected ? "Connected" : "Disconnected"}
      </Text>
      {/* Toast overlay for INVALID_MOVIE and other errors */}
      {toastMessage && (
        <View style={styles.toast}>
          <Text style={styles.toastText}>❌ {toastMessage}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "space-between",
    alignItems: "center",
  },
  letter: {
    fontSize: 18,
  },
  bold: {
    fontWeight: "bold",
  },
  turn: {
    fontSize: 16,
  },
  roomId: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },
  waiting: {
    fontSize: 16,
    fontStyle: "italic",
    color: "#666",
  },
  toast: {
    position: "absolute",
    bottom: 40,
    left: 20,
    right: 20,
    backgroundColor: "#cc3333",
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 18,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 10,
    zIndex: 999,
  },
  toastText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 15,
  },
});
