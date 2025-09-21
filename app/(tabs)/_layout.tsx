import { Tabs } from 'expo-router';
import React from 'react';
import { Image } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ headerShown:false }}>
      <Tabs.Screen
        name="index"
        options={{
          title:'Timer',
          tabBarIcon:()=>(
            <Image source={require('../../assets/timer.png')} style={{width:28,height:28}} />
          )
        }}
      />
      <Tabs.Screen
        name="options"
        options={{
          title:'Options',
          tabBarIcon:()=>(
            <Image source={require('../../assets/settings-icon.png')} style={{width:28,height:28}} />
          )
        }}
      />
    </Tabs>
  );
}
