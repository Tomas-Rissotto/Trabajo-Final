import { Route, Routes } from "react-router";
import "./index.css";
import ChatsScreen from "./Screens/chatsScreen/chatsScreen";
import ChatScreen from "./Screens/chatScreen/ChatScreen";
import ChatEmptyState from "./Components/ChatEmptyState/ChatEmptyState";
import NuevoContactoScreen from "./Screens/nuevoContactoScreen/NuevoContactoScreen";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<ChatsScreen />}>
        <Route index element={<ChatEmptyState />} />
        <Route path="contact/:contact_id" element={<ChatScreen />} />
      </Route>

      <Route path="/Nuevo-Contacto" element={<NuevoContactoScreen />} />
    </Routes>
  );
}