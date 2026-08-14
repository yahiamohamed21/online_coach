"use client";

import { useState, useRef, useEffect } from "react";
import { Search, MoreVertical, Paperclip, Send, Phone, Video, Image as ImageIcon } from "lucide-react";

const INITIAL_CHATS = [
  {
    id: 1, name: "Ahmed Hassan", time: "10:45 AM", msg: "I struggled a bit with the RDLs today...", unread: 0, online: true,
    messages: [
      { sender: 'Ahmed, 09:30 AM', content: 'Good morning coach! Finished the leg workout today.', type: 'in' },
      { sender: 'Ahmed, 09:31 AM', content: 'I struggled a bit with the RDLs today, my lower back hurts.', type: 'in' },
      { sender: 'You, 10:15 AM', content: 'Hey Ahmed! Great job pushing through.', type: 'out' },
      { sender: 'You, 10:15 AM', content: 'Can you send me a quick video of your form from the side angle? We might need to adjust your hip hinge.', type: 'out' },
    ]
  },
  {
    id: 2, name: "Sarah Ali", time: "Yesterday", msg: "Here are my check-in photos for this week!", unread: 1, online: false,
    messages: [
      { sender: 'Sarah, Yesterday', content: 'Hey coach, check-in time!', type: 'in' },
      { sender: 'Sarah, Yesterday', content: 'Here are my check-in photos for this week!', type: 'in' },
    ]
  },
  {
    id: 3, name: "Omar Kamal", time: "Tue", msg: "Got it, I'll adjust my macros accordingly.", unread: 0, online: false,
    messages: [
      { sender: 'You, Tue', content: 'Omar, I bumped up your carbs for training days.', type: 'out' },
      { sender: 'Omar, Tue', content: "Got it, I'll adjust my macros accordingly.", type: 'in' },
    ]
  }
];

export default function ClientMessagesPage() {
  const [chats, setChats] = useState(INITIAL_CHATS);
  const [activeChatId, setActiveChatId] = useState(1);
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeChat = chats.find(c => c.id === activeChatId) || chats[0];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeChat.messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;

    setChats(chats.map(chat => {
      if (chat.id === activeChatId) {
        return {
          ...chat,
          messages: [...chat.messages, { sender: 'You, Just now', content: inputText, type: 'out' }],
          msg: inputText // update last message preview
        };
      }
      return chat;
    }));

    setInputText("");
  };


  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col -mx-8 -my-8 px-8 py-8">
      <div className="flex justify-between items-center mb-6 shrink-0">
        <h1 className="font-display text-3xl uppercase tracking-wider text-on-surface">Client Messages</h1>
      </div>

      <div className="flex-1 bg-surface rounded-3xl border border-white/5 overflow-hidden flex shadow-2xl shadow-black/50 min-h-0">

        {/* Left Side */}
        <div className="w-80 border-r border-white/5 flex flex-col bg-surface-container-low/30">
          <div className="p-4 border-b border-white/5">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
              <input
                type="text"
                placeholder="Search messages..."
                className="w-full bg-surface-container-low border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-on-surface focus:outline-none focus:border-primary-container transition-colors"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => {
                  setActiveChatId(chat.id);
                  // Clear unread on click
                  if (chat.unread > 0) {
                    setChats(chats.map(c => c.id === chat.id ? { ...c, unread: 0 } : c));
                  }
                }}
                className={`w-full p-4 flex items-start gap-3 border-b border-white/5 text-left transition-colors ${chat.id === activeChatId ? 'bg-primary-container/10 border-l-2 border-l-primary-container' : 'hover:bg-white/5 border-l-2 border-l-transparent'}`}
              >
                <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface font-display shrink-0 relative">
                  {chat.name.charAt(0)}
                  {chat.unread > 0 && <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-error rounded-full border-2 border-surface"></span>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <span className={`text-sm truncate ${chat.id === activeChatId ? 'text-primary-container font-semibold' : 'text-on-surface font-medium'}`}>{chat.name}</span>
                    <span className={`text-xs ${chat.id === activeChatId || chat.unread > 0 ? 'text-primary-container font-medium' : 'text-on-surface-variant'}`}>{chat.time}</span>
                  </div>
                  <p className={`text-sm truncate ${chat.unread > 0 ? 'text-on-surface font-medium' : 'text-on-surface-variant'}`}>{chat.msg}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Side */}
        <div className="flex-1 flex flex-col bg-surface/50">
          <div className="p-4 border-b border-white/5 flex justify-between items-center bg-surface-container-low/30 backdrop-blur-md">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center text-on-surface font-display">
                {activeChat.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-on-surface font-medium">{activeChat.name}</h2>
                <div className="flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${activeChat.online ? 'bg-green-400' : 'bg-on-surface-variant'}`}></span>
                  <span className="text-xs text-on-surface-variant">{activeChat.online ? 'Online' : 'Offline'}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 text-on-surface-variant hover:text-primary-container transition-colors rounded-lg hover:bg-white/5"><Phone className="w-4 h-4" /></button>
              <button className="p-2 text-on-surface-variant hover:text-primary-container transition-colors rounded-lg hover:bg-white/5"><Video className="w-4 h-4" /></button>
              <div className="w-px h-6 bg-white/10 mx-1"></div>
              <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors rounded-lg hover:bg-white/5"><MoreVertical className="w-4 h-4" /></button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar flex flex-col">
            <div className="text-center">
              <span className="text-xs text-on-surface-variant font-label-caps tracking-widest uppercase bg-surface-container-low px-3 py-1 rounded-full">Today</span>
            </div>

            {activeChat.messages.map((m, i) => (
              <div key={i} className={`flex flex-col gap-1 max-w-[70%] ${m.type === 'in' ? 'self-start' : 'self-end items-end ml-auto'}`}>
                <span className={`text-xs text-on-surface-variant ${m.type === 'in' ? 'ml-1' : 'mr-1'}`}>{m.sender}</span>
                <div className={`p-3 rounded-2xl ${m.type === 'in' ? 'bg-surface-container-low text-on-surface rounded-tl-sm border border-white/5' : 'bg-primary-container text-on-primary-fixed rounded-tr-sm'}`}>
                  {m.content}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-4 bg-surface border-t border-white/5">
            <div className="flex items-end gap-2 bg-surface-container-low border border-white/10 rounded-2xl p-2 focus-within:border-primary-container transition-colors">
              <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors shrink-0">
                <Paperclip className="w-5 h-5" />
              </button>
              <button className="p-2 text-on-surface-variant hover:text-on-surface transition-colors shrink-0">
                <ImageIcon className="w-5 h-5" />
              </button>
              <textarea
                placeholder="Type your message..."
                className="w-full bg-transparent text-sm text-on-surface focus:outline-none resize-none py-2 px-1 max-h-32 min-h-[40px] custom-scrollbar"
                rows={1}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
              ></textarea>
              <button onClick={handleSend} className="p-2 bg-primary-container text-on-primary-fixed hover:opacity-90 transition-opacity rounded-xl shrink-0">
                <Send className="w-5 h-5 ml-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
