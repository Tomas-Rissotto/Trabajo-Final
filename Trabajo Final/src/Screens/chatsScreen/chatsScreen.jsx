import { Outlet, useLocation } from "react-router";
import "./chatsScreen.css";
import Sidebar from "../../Components/Sidebar/Sidebar";

export default function ChatsScreen() {
  const location = useLocation();
  const isChatOpen = location.pathname.startsWith("/contact/");

  return (
    <div className={`chats-layout ${isChatOpen ? "chat-open" : ""}`}>
      <Sidebar />

      <main className="chats-main">
        <Outlet />
      </main>
    </div>
  );
}