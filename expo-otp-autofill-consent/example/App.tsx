import { useEffect, useState, useRef } from "react";
import {
  addSmsListener,
  addSmsTimeoutListener,
  startSmsUserConsent,
  removeSmsListener,
} from "expo-otp-autofill-consent";
import {
  Button,
  ScrollView,
  Text,
  View,
  StyleSheet,
  Platform,
  TextInput,
} from "react-native";

export default function App() {
  const [receivedSms, setReceivedSms] = useState<string | null>(null);
  const [status, setStatus] = useState<string>("Ready");
  const [otp, setOtp] = useState<string>("");

  useEffect(() => {
    // Auto-start SMS listener on mount (muvnw pattern)
    const initSmsRetriever = async () => {
      try {
        await startSmsUserConsent();
        setStatus("Listening for SMS...");
      } catch (error: any) {
        console.error("Failed to init SMS consent:", error);
        setStatus("Ready");
      }
    };

    initSmsRetriever();

    // Listen for SMS with automatic OTP extraction
    const receivedSub = addSmsListener((event) => {
      if (event?.message) {
        setReceivedSms(event.message);
        setStatus("SMS Received");
        
        // Extract 6-digit OTP (muvnw pattern)
        const extractedOtp = event.message.match(/\b\d{6}\b/)?.[0];
        if (extractedOtp) {
          setOtp(extractedOtp);
          setStatus("OTP Auto-filled!");
        }
      }
    });

    const timeoutSub = addSmsTimeoutListener((event) => {
      console.warn("SMS Timeout:", event.message);
      setStatus(`Timeout: ${event.message}`);
    });

    return () => {
      receivedSub?.remove();
      timeoutSub?.remove();
      removeSmsListener();
    };
  }, []);

  const handleManualStart = async () => {
    try {
      setReceivedSms(null);
      setOtp("");
      setStatus("Waiting for SMS...");
      await startSmsUserConsent();
    } catch (error: any) {
      setStatus(`Error: ${error.message}`);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.header}>OTP Autofill Consent</Text>

        <View style={styles.card}>
          <Text style={styles.statusLabel}>Status:</Text>
          <Text style={styles.statusText}>{status}</Text>
        </View>

        {otp && (
          <View style={[styles.card, styles.otpCard]}>
            <Text style={styles.receivedLabel}>Auto-extracted OTP:</Text>
            <TextInput
              style={styles.otpInput}
              value={otp}
              onChangeText={setOtp}
              keyboardType="number-pad"
              maxLength={6}
              placeholder="000000"
            />
          </View>
        )}

        {receivedSms && (
          <View style={[styles.card, styles.successCard]}>
            <Text style={styles.receivedLabel}>Full SMS Message:</Text>
            <Text style={styles.receivedText}>{receivedSms}</Text>
          </View>
        )}

        <View style={styles.buttonContainer}>
          <Button
            title="Restart SMS Listener"
            onPress={handleManualStart}
            color={Platform.OS === "android" ? "#2196F3" : undefined}
          />
        </View>

        <Text style={styles.hint}>
          {Platform.OS === "android"
            ? "On Android, this will trigger the SMS User Consent dialog when a message arrives from a sender not in your contacts."
            : "On iOS, OTP autofill is handled natively by the system keyboard."}
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
    paddingVertical: 100,
  },
  content: {
    padding: 20,
    alignItems: "stretch",
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 30,
    textAlign: "center",
    color: "#333",
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  otpCard: {
    borderLeftWidth: 5,
    borderLeftColor: "#FF9800",
  },
  successCard: {
    borderLeftWidth: 5,
    borderLeftColor: "#4CAF50",
  },
  statusLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  statusText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#2196F3",
  },
  receivedLabel: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
  },
  receivedText: {
    fontSize: 16,
    color: "#333",
    lineHeight: 22,
  },
  otpInput: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FF9800",
    textAlign: "center",
    letterSpacing: 8,
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: "#FF9800",
  },
  buttonContainer: {
    marginTop: 10,
    borderRadius: 8,
    overflow: "hidden",
  },
  hint: {
    marginTop: 30,
    fontSize: 14,
    color: "#888",
    textAlign: "center",
    fontStyle: "italic",
    lineHeight: 20,
  },
});
