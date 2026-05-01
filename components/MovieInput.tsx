import { View, TextInput, Button, StyleSheet } from "react-native";
import { useState } from "react";

type Props = {
  onSubmit: (movie: string) => void;
  disabled?: boolean;
  requiredLetter: string; // [NEW]
};

export default function MovieInput({ onSubmit, disabled, requiredLetter }: Props) {
  const [value, setValue] = useState("");

  function handleSubmit() {
    if (disabled) return;
    const movie = value.trim();

    if (!movie) return;

    // Validation
    const firstLetter = movie[0].toUpperCase();
    if (firstLetter !== requiredLetter) {
      alert(`Movie must start with the letter '${requiredLetter}'!`);
      return;
    }

    onSubmit(movie);
    setValue("");
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={[styles.input, disabled && styles.disabledInput]}
        value={value}
        onChangeText={setValue}
        placeholder={`Enter movie starting with '${requiredLetter}'...`}
        editable={!disabled}
      />
      <View style={styles.buttonContainer}>
        <Button title="Submit" onPress={handleSubmit} disabled={disabled} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 12,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    fontSize: 18,
    borderColor: "#ccc",
    backgroundColor: "white",
  },
  disabledInput: {
    backgroundColor: "#f0f0f0",
    color: "#999",
  },
  buttonContainer: {
    height: 50,
  }
});
