import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { TrafficLight } from "./01-useState/TrafficLight";
import { TrafficLightWithHook } from "./02-useEffect/TrafficLightEffectWithHook";
import { TrafficLightWithEffect } from "./02-useEffect/TrafficLightWithEffect";
import { PokemonPage } from "./03-examples/PokemonPage";
import { HooksApp } from "./HooksApp";
import "./index.css";
import { FocusScreen } from "./04-useRef/FocusScreen";
import { TasksApp } from "./05-useReducer/TaksApp";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <HooksApp /> */}
    {/* <TrafficLight /> */}
    {/* <TrafficLightWithEffect /> */}
    {/* <TrafficLightWithHook /> */}
    {/* <PokemonPage /> */}
    {/* <FocusScreen /> */}
    <TasksApp />
  </StrictMode>,
);
