import "@/global.css"
import { GluestackUIProvider } from '@/components/ui/gluestack-ui-provider'
import { Slot, Stack, Tabs } from 'expo-router'
import React from 'react'

export default function RootLayout() {
  return (
    <GluestackUIProvider mode="light">
      <Stack>
        <Stack.Screen name="index" options={{title: "Shop"}} />
        {/* <Stack.Screen name="product/[id]" options={{title: "Product Detail"}} /> */}
      </Stack>
      

    </GluestackUIProvider>
  )
}
