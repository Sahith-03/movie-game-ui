import { View, Text, StyleSheet } from "react-native";

type Props = {
  lives: number;
};

export default function Lives({ lives }: Props) {
  return (
    <View style={styles.container}>
      {Array.from({ length: lives }).map((_, i) => (
        <Text key={i} style={styles.heart}>❤️</Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    gap: 6,
  },
  heart: {
    fontSize: 20,
  },
});
