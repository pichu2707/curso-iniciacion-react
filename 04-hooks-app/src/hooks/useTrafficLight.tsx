import { useEffect, useState } from "react";

const colors = {
  red: "bg-red-500 animate-pulse",
  yellow: "bg-yellow-500 animate-pulse",
  green: "bg-green-500 animate-pulse",
};

export type TrafficLightColor = keyof typeof colors;

export const useTrafficLight = () => {
  //Indicamos una pieza de estado
  const [light, setLight] = useState<TrafficLightColor>("red");
  const [countdown, setCountdown] = useState(5);

  // Efecto para nuestro countdown
  useEffect(() => {
    if (countdown === 0) return;

    const intervaldId = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => {
      clearInterval(intervaldId);
    };
  }, [countdown, light]);

  // Efecto de cambio de color de luz
  useEffect(() => {
    if (countdown === 0) {
      setCountdown(5);
      if (light === "red") {
        setLight("green");
        return;
      }
      if (light === "yellow") {
        setLight("red");
        return;
      }
      if (light === "green") {
        setLight("yellow");
        return;
      }
      return;
    }
  });

  return {
    // Props
    countdown,

    // Computed
    percentage: (countdown / 5) * 100,
    greenLight: light === "green" ? colors.green : "bg-gray-500",
    yellowLight: light === "yellow" ? colors.yellow : "bg-gray-500",
    redLight: light === "red" ? colors.red : "bg-gray-500",
    // Methods
  };
};
