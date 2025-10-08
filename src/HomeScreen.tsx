import { StyleSheet, View, ImageBackground } from 'react-native'
import React from 'react'


export default function HomeScreen() {
  return (
    <ImageBackground
    source={{uri: 'https://img.freepik.com/premium-vector/technology-abstract-welcome-banner-background-website-landing-page-template-design_633079-77.jpg'}}
    style={styles.container}
   resizeMode="cover"
    >
    <View >
      {/* <Text style={styles.heading}>Welcome To HomeScreen</Text> */}
    </View>
    </ImageBackground>
  )
}

const styles = StyleSheet.create({
    container: { flex: 1, alignItems: 'center', justifyContent: "center", height: 800, width: 350 },
})