import React, { useContext, useEffect, useRef, useState } from 'react';
import { ImageBackground, Pressable, StyleSheet, Text, Vibration, View } from 'react-native';
import { TimerContext } from './TimerContext';

export default function TimerPage() {
  const { workTime, breakTime } = useContext(TimerContext);

  const [secondsLeft, setSecondsLeft] = useState(workTime * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isWorkTime, setIsWorkTime] = useState(true);
  const [endTime, setEndTime] = useState<number | null>(null);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!isRunning) {
      setSecondsLeft(isWorkTime ? workTime * 60 : breakTime * 60);
    }
  }, [workTime, breakTime, isWorkTime, isRunning]);

  useEffect(() => {
    if (isRunning && endTime) {
      intervalRef.current = setInterval(() => {
        const diff = Math.max(0, Math.floor((endTime - Date.now()) / 1000));
        setSecondsLeft(diff);

        if (diff <= 0) {
          Vibration.vibrate(1000);
          if (isWorkTime) {
            setIsWorkTime(false);
            setEndTime(Date.now() + breakTime * 60 * 1000);
            setSecondsLeft(breakTime * 60);
          } else {
            setIsWorkTime(true);
            setIsRunning(false);
            setEndTime(null);
            setSecondsLeft(workTime * 60);
          }
        }
      }, 1000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, endTime, isWorkTime, workTime, breakTime]);

  const formatTime = (secs: number) => {
    const minutes = Math.floor(secs / 60);
    const seconds = secs % 60;
    return `${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
  };

  const toggleTimer = () => {
    if (!isRunning) {
      setEndTime(Date.now() + secondsLeft * 1000);
      setIsRunning(true);
    } else {
      setIsRunning(false);
      setEndTime(null);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setEndTime(null);
    setSecondsLeft(isWorkTime ? workTime * 60 : breakTime * 60);
  };

  return (
    <ImageBackground
      source={isWorkTime ? require('../../assets/background.png') : require('../../assets/night.png')}
      style={styles.background}
    >
      <View style={styles.container}>
        <Text style={styles.modeText}>{isWorkTime ? 'Work' : 'Break'}</Text>
        <Text style={styles.timer}>{formatTime(secondsLeft)}</Text>

        <Pressable
          style={[styles.button, { backgroundColor: isRunning ? '#ff4d4d' : '#4CAF50' }]}
          onPress={toggleTimer}
        >
          <Text style={styles.buttonText}>{isRunning ? 'Stop' : 'Start'}</Text>
        </Pressable>

        <Pressable style={[styles.button, { backgroundColor: '#2196F3' }]} onPress={handleReset}>
          <Text style={styles.buttonText}>Reset</Text>
        </Pressable>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex:1, width:'100%', height:'100%' },
  container: { flex:1, justifyContent:'center', alignItems:'center', backgroundColor:'rgba(0,0,0,0.3)' },
  modeText: { fontSize:28, marginBottom:10, fontWeight:'bold', color:'#fff' },
  timer: { fontSize:56, marginBottom:30, color:'#fff' },
  button: { paddingVertical:15, paddingHorizontal:40, borderRadius:10, marginVertical:10 },
  buttonText: { color:'#fff', fontSize:20, fontWeight:'bold' }
});
