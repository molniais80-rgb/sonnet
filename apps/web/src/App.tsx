import { useMemo, useState } from "react";
import { Archive, Bell, Check, CheckCheck, ChevronDown, CircleUserRound, File, Image, Menu, MessageCircle, MoreVertical, Pencil, Phone, Plus, Search, Send, Settings, Smile, Users, Video, X } from "lucide-react";

type Chat = { id: number; name: string; initials: string; color: string; message: string; time: string; unread?: number; online?: boolean; group?: boolean };
const initialChats: Chat[] = [
  { id: 1, name: "Избранное", initials: "★", color: "#6c9bd2", message: "Заметки и сохранённые сообщения", time: "12:42" },
  { id: 2, name: "Команда Sonnet", initials: "S", color: "#7c83db", message: "Алексей: макет уже готов", time: "12:38", unread: 3, group: true },
  { id: 3, name: "Мария", initials: "М", color: "#d68b9c", message: "Хорошо, договорились!", time: "12:21", online: true },
  { id: 4, name: "Новости", initials: "N", color: "#5aa6a0", message: "Новые обновления проекта", time: "Вчера", group: true },
  { id: 5, name: "Данияр", initials: "Д", color: "#b38bce", message: "Отправил фотографию", time: "Вт" }
];
function App() {
  const [chats] = useState(initialChats);
  const [active, setActive] = useState(2);
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState<string[]>([]);
  const [dark, setDark] = useState(true);
  const [mobileChat, setMobileChat] = useState(false);
  const current = chats.find(c => c.id === active)!;
  const filtered = useMemo(() => chats.filter(c => c.name.toLowerCase().includes(query.toLowerCase())), [chats, query]);
  function send() { if (message.trim()) { setSent(v => [...v, message.trim()]); setMessage(""); } }
  return <main className={dark ? "app dark" : "app light"}>
    <aside className={`sidebar ${mobileChat ? "hide-mobile" : ""}`}>
      <header className="side-header">
        <button className="icon-btn" aria-label="Меню"><Menu size={21}/></button>
        <div className="search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Поиск"/></div>
        <button className="icon-btn" onClick={()=>setDark(!dark)} title="Сменить тему"><Settings size={19}/></button>
      </header>
      <div className="tabs"><button className="tab active">Все чаты</button><button className="tab">Личные</button><button className="tab">Группы</button></div>
      <section className="chat-list">
        {filtered.map(chat=><button key={chat.id} className={`chat-row ${active===chat.id?"selected":""}`} onClick={()=>{setActive(chat.id);setMobileChat(true);}}>
          <div className="avatar" style={{background:chat.color}}>{chat.initials}{chat.online&&<i/>}</div>
          <div className="chat-meta"><div className="chat-top"><strong>{chat.name}</strong><time>{chat.time}</time></div><div className="chat-bottom"><span>{chat.message}</span>{chat.unread&&<b>{chat.unread}</b>}</div></div>
        </button>)}
        {!filtered.length&&<div className="empty">Ничего не найдено</div>}
      </section>
      <button className="compose" title="Новое сообщение"><Plus size={24}/></button>
      <footer className="side-footer"><CircleUserRound size={19}/><span>Мой профиль</span><span className="footer-spacer"/><Archive size={18}/></footer>
    </aside>
    <section className={`conversation ${!mobileChat ? "hide-mobile" : ""}`}>
      <header className="chat-header">
        <button className="icon-btn mobile-back" onClick={()=>setMobileChat(false)}><X size={20}/></button>
        <div className="avatar small" style={{background:current.color}}>{current.initials}</div>
        <div className="header-person"><strong>{current.name}</strong><span>{current.online?"в сети":"был(а) недавно"}</span></div>
        <div className="header-actions"><button className="icon-btn"><Search/></button><button className="icon-btn"><Phone/></button><button className="icon-btn"><Video/></button><button className="icon-btn"><MoreVertical/></button></div>
      </header>
      <div className="messages">
        <div className="date-pill">Сегодня</div>
        <div className="bubble incoming">Добро пожаловать в Sonnet!<small>12:30</small></div>
        <div className="bubble incoming">Здесь появятся ваши сообщения и чаты.<small>12:31</small></div>
        <div className="bubble outgoing">Проверяю новый мессенджер 👋<small>12:35 <CheckCheck size={14}/></small></div>
        {sent.map((s,i)=><div className="bubble outgoing" key={i}>{s}<small>Сейчас <Check size={14}/></small></div>)}
      </div>
      <div className="composer">
        <button className="icon-btn attach"><Plus/></button>
        <input value={message} onChange={e=>setMessage(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")send();}} placeholder="Сообщение..." />
        <button className="icon-btn"><Smile/></button>
        <button className="send" onClick={send} aria-label="Отправить"><Send size={19}/></button>
      </div>
      <div className="demo-note">Предварительный интерфейс · сообщения пока не сохраняются на сервере</div>
    </section>
  </main>;
}
export default App;
