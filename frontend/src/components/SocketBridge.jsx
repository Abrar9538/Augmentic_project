import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAnalytics } from "../redux/slices/analyticsSlice.js";
import { refreshPriorities, syncTasksFromSocket } from "../redux/slices/taskSlice.js";
import { connectSocket, disconnectSocket } from "../services/socket.js";

const SocketBridge = () => {
  const dispatch = useDispatch();
  const token = useSelector((state) => state.auth.token);

  useEffect(() => {
    if (!token) return undefined;

    const socket = connectSocket(token);
    socket?.on("tasks:sync", (tasks) => {
      dispatch(syncTasksFromSocket(tasks));
      dispatch(fetchAnalytics());
    });

    const intervalId = window.setInterval(() => {
      dispatch(refreshPriorities());
    }, 60_000);

    return () => {
      socket?.off("tasks:sync");
      window.clearInterval(intervalId);
      disconnectSocket();
    };
  }, [dispatch, token]);

  return null;
};

export default SocketBridge;
