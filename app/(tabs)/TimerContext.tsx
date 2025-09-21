import React, { createContext, ReactNode, useState } from 'react';

interface TimerContextType {
  workTime: number;
  breakTime: number;
  setWorkTime: (time: number) => void;
  setBreakTime: (time: number) => void;
}

export const TimerContext = createContext<TimerContextType>({
  workTime: 25,
  breakTime: 5,
  setWorkTime: () => {},
  setBreakTime: () => {},
});

export const TimerProvider = ({ children }: { children: ReactNode }) => {
  const [workTime, setWorkTime] = useState<number>(25);
  const [breakTime, setBreakTime] = useState<number>(5);

  return (
    <TimerContext.Provider value={{ workTime, breakTime, setWorkTime, setBreakTime }}>
      {children}
    </TimerContext.Provider>
  );
};
