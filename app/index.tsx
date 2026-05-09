import { router } from "expo-router";
import { useEffect } from "react";
import { Text, View, StyleSheet, ActivityIndicator, Image } from "react-native";



export default function Index() {
  //delay 3 seconds before navigating to the input screen
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/input");
    }, 3000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <View style={styles.container}>
      <Image style={styles.imglogo} source={require('../assets/images/insurance.png')} />
      <Text style={styles.txtHeader}>Smart Auto Loan</Text>
      <Text style={styles.txtSub}>วางแผนออกรถระดับมือโปร</Text>
      <ActivityIndicator size="large" color="#1100ffce" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#1e293b",
  },
  txtHeader: {
    fontSize: 45,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 20,
    fontFamily: "Kanit_400Regular",
  },
  txtSub: {
    fontSize: 20,
    color: "#ffffff",
    marginBottom: 20,
    fontFamily: "Kanit_400Regular",
  },
  imglogo: {
    width: 200,
    height: 200,
    marginBottom: 20,
    borderRadius: 20,
  },
})
