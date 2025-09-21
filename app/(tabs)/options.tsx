import React, { useContext, useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { TimerContext } from './TimerContext';

export default function OptionsPage() {
  const { workTime, breakTime, setWorkTime, setBreakTime } = useContext(TimerContext);

  const changeTime = (type:'work'|'break', delta:number) => {
    if (type==='work') setWorkTime(Math.max(1, workTime+delta));
    else setBreakTime(Math.max(1, breakTime+delta));
  };

  const colorAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(colorAnim,{toValue:1,duration:4000,useNativeDriver:false}),
        Animated.timing(colorAnim,{toValue:0,duration:4000,useNativeDriver:false}),
      ])
    ).start();
  }, []);

  const backgroundColor = colorAnim.interpolate({
    inputRange:[0,1],
    outputRange:['rgb(0,122,255)','rgb(0,200,100)']
  });

  return (
    <Animated.View style={[styles.container,{backgroundColor}]}>
      <Text style={styles.heading}>⚙️ Settings</Text>

      <View style={styles.row}>
        <Text style={styles.label}>Work: {workTime} min</Text>
        <Pressable style={styles.smallButton} onPress={()=>changeTime('work',1)}><Text style={styles.buttonText}>+</Text></Pressable>
        <Pressable style={styles.smallButton} onPress={()=>changeTime('work',-1)}><Text style={styles.buttonText}>-</Text></Pressable>
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>Break: {breakTime} min</Text>
        <Pressable style={styles.smallButton} onPress={()=>changeTime('break',1)}><Text style={styles.buttonText}>+</Text></Pressable>
        <Pressable style={styles.smallButton} onPress={()=>changeTime('break',-1)}><Text style={styles.buttonText}>-</Text></Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:'center', alignItems:'center' },
  heading:{ fontSize:32,fontWeight:'bold',marginBottom:30,color:'#fff', textShadowColor:'rgba(0,0,0,0.3)',textShadowOffset:{width:2,height:2},textShadowRadius:5 },
  row:{ flexDirection:'row',alignItems:'center',marginBottom:20 },
  label:{ fontSize:22,fontWeight:'600',color:'#fff',marginRight:10 },
  smallButton:{ paddingVertical:10,paddingHorizontal:15,borderWidth:1,borderRadius:8,borderColor:'#fff',marginHorizontal:5,backgroundColor:'rgba(255,255,255,0.2)' },
  buttonText:{ fontSize:20,fontWeight:'bold',color:'#fff' }
});
