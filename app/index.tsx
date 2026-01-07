import { View, Text, Button } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function App() {

    const router = useRouter()
  return (
    <SafeAreaView>
      <Text>index</Text>
      <Button title='หน้าคำนวณพื้นที่สี่เหลี่ยมจัตุรัส'onPress={() =>router.navigate("/Cal")}/>
    </SafeAreaView>
  )
}