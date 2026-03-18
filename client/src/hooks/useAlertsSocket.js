import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { addAlert, seedAlerts, setConnectionStatus } from "../store/alertsSlice";

const WS_URL = import.meta.env.VITE_WS_URL || "ws://localhost:8080";

export function useAlertsSocket() {
  const dispatch = useDispatch();

  useEffect(() => {
    const socket = new WebSocket(WS_URL);
    dispatch(setConnectionStatus("connecting"));

    socket.onopen = () => {
      dispatch(setConnectionStatus("connected"));
    };

    socket.onclose = () => {
      dispatch(setConnectionStatus("disconnected"));
    };

    socket.onerror = () => {
      dispatch(setConnectionStatus("error"));
    };

    socket.onmessage = (event) => {
      const payload = JSON.parse(event.data);
      if (payload.type === "seed") {
        dispatch(seedAlerts(payload.alerts));
      }
      if (payload.type === "alert") {
        dispatch(addAlert(payload.alert));
      }
    };

    return () => {
      socket.close();
    };
  }, [dispatch]);
}
