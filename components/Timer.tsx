import { Text, StyleSheet } from "react-native";

type Props = {
  timeLeft: number;
};

export default function Timer({ timeLeft }: Props) {
  return (
    <Text style={[styles.timer, timeLeft <= 3 && styles.danger]}>
      {timeLeft}s
    </Text>
  );
}

const styles = StyleSheet.create({
  timer: {
    fontSize: 42,
    fontWeight: "bold",
    color: "#2ecc71",
  },
  danger: {
    color: "#e74c3c",
  },
});
