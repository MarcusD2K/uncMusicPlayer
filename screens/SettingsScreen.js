import { View, Text, Switch, Button, StyleSheet } from "react-native";
import { useState } from "react";

export default function SettingsScreen() {
  const [darkMode, setDarkMode] = useState(false);
  const [gestureEnabled, setGestureEnabled] = useState(true);
  const [cameraEnabled, setCameraEnabled] = useState(false);
  const [bluetoothEnabled, setBluetoothEnabled] = useState(false);
  const [notifyPlayback, setNotifyPlayback] = useState(true);
  const [notifyDownloads, setNotifyDownloads] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>

      {/* Input Methods */}
      <Text style={styles.section}>Input Methods</Text>
      <Row label="Enable Touch Gestures" value={gestureEnabled} setValue={setGestureEnabled} />
      <Row label="Enable Camera Gestures" value={cameraEnabled} setValue={setCameraEnabled} />
      <Button title="Calibrate Camera Gestures" onPress={() => alert("Calibrate...")} />

      {/* Bluetooth */}
      <Text style={styles.section}>Bluetooth / Devices</Text>
      <Row label="Enable Bluetooth" value={bluetoothEnabled} setValue={setBluetoothEnabled} />
      <Button title="Scan & Connect" onPress={() => alert("Scanning devices...")} />

      {/* Appearance */}
      <Text style={styles.section}>Appearance</Text>
      <Row label="Dark Theme" value={darkMode} setValue={setDarkMode} />

      {/* Notifications */}
      <Text style={styles.section}>Notifications</Text>
      <Row label="Playback Notifications" value={notifyPlayback} setValue={setNotifyPlayback} />
      <Row label="Download Complete" value={notifyDownloads} setValue={setNotifyDownloads} />

      {/* Tutorial */}
      <Text style={styles.section}>Tutorial</Text>
      <Button title="Open Tutorial Mode" onPress={() => alert("Tutorial coming soon")} />
    </View>
  );
}

function Row({ label, value, setValue }) {
  return (
    <View style={styles.row}>
      <Text>{label}</Text>
      <Switch value={value} onValueChange={setValue} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 22, fontWeight: "bold", textAlign: "center", marginBottom: 10 },
  section: { fontSize: 14, fontWeight: "700", marginTop: 16, marginBottom: 6 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 4,
  },
});
