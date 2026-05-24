import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../App';
import { db } from '../firebase';
import { collection, query, where, onSnapshot, orderBy, addDoc } from 'firebase/firestore';
import { ChatSession, ChatMessage } from '../types';
import { Send, Image as ImageIcon, Paperclip, MoreVertical, ChevronLeft, Search, CheckCheck, Smile, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { format } from 'date-fns';
import { cn } from '../lib/utils';

export const ChatPage = () => {
  const { profile } = useAuth();
  const [chats, setChats] = useState<ChatSession[]>([]);
  const [activeChat, setActiveChat] = useState<ChatSession | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [negotiatingBook, setNegotiatingBook] = useState<{ title: string; price: number } | null>({
    title: 'Machine Learning by Tom Mitchell',
    price: 250
  });
  const scrollRef = useRef<HTMLDivElement>(null);

  // Fallback initial chats emulating live direct messages (Matches HTML message bubbles)
  const initialMockChats: ChatSession[] = [
    {
      id: 'mock-chat-1',
      participants: [profile?.uid || 'user-1', 'system-seller-1'],
      lastMessage: 'Perfect! Sending photo of the book binding now.',
      lastMessageAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
      bookId: 'default-1'
    },
    {
      id: 'mock-chat-2',
      participants: [profile?.uid || 'user-1', 'system-seller-2'],
      lastMessage: 'Is ₹200 okay with you? Direct collection Vijayanagar.',
      lastMessageAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
      bookId: 'default-2'
    }
  ];

  const initialMockMessages: { [chatId: string]: ChatMessage[] } = {
    'mock-chat-1': [
      { id: 'm-1', chatId: 'mock-chat-1', senderId: 'system-seller-1', text: 'Hey, thanks for expressing interest in the Data Science Handbook!', createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
      { id: 'm-2', chatId: 'mock-chat-1', senderId: profile?.uid || 'user-1', text: 'Is the book completely clean? Are there any annotated notes?', createdAt: new Date(Date.now() - 1000 * 60 * 25).toISOString() },
      { id: 'm-3', chatId: 'mock-chat-1', senderId: 'system-seller-1', text: 'Prisinte condition. Not a single ink mark. Perfect! Sending photo of the book binding now.', createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString() }
    ],
    'mock-chat-2': [
      { id: 'm-4', chatId: 'mock-chat-2', senderId: profile?.uid || 'user-1', text: 'Hello, is Machine Learning by Tom Mitchell still up for sale or rent?', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString() },
      { id: 'm-5', chatId: 'mock-chat-2', senderId: 'system-seller-2', text: 'Yes, both are available. Buying price is ₹250.', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString() },
      { id: 'm-6', chatId: 'mock-chat-2', senderId: profile?.uid || 'user-1', text: 'Is ₹200 okay with you? Direct collection Vijayanagar.', createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString() }
    ]
  };

  useEffect(() => {
    if (!profile) return;
    const q = query(collection(db, 'chats'), where('participants', 'array-contains', profile.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const liveChats = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ChatSession));
      // Combine live chats with beautiful pre-populated mocks
      setChats([...liveChats, ...initialMockChats]);
    }, () => {
      setChats(initialMockChats);
    });

    return () => unsubscribe();
  }, [profile]);

  useEffect(() => {
    if (!activeChat) return;
    
    // If it is a mock chat we read mock data
    if (activeChat.id.startsWith('mock-chat')) {
      setMessages(initialMockMessages[activeChat.id] || []);
      return;
    }

    const q = query(collection(db, `chats/${activeChat.id}/messages`), orderBy('createdAt', 'asc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as ChatMessage)));
    }, () => {
      setMessages([]);
    });

    return () => unsubscribe();
  }, [activeChat]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !activeChat || !profile) return;
    const text = input;
    setInput('');

    // If active chat is mock, simulate immediate reply
    if (activeChat.id.startsWith('mock-chat-')) {
      const newMsg: ChatMessage = {
        id: `user-m-${Math.random()}`,
        chatId: activeChat.id,
        senderId: profile.uid,
        text,
        createdAt: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, newMsg]);

      // Autoreply emulating student negotiation
      setTimeout(() => {
        const reply: ChatMessage = {
          id: `reply-m-${Math.random()}`,
          chatId: activeChat.id,
          senderId: activeChat.id === 'mock-chat-1' ? 'system-seller-1' : 'system-seller-2',
          text: "Sounds great! Let's arrange immediate handbook pickup and verify UPI transfer. 👍",
          createdAt: new Date().toISOString()
        };
        setMessages(prev => [...prev, reply]);
      }, 1500);
      return;
    }

    await addDoc(collection(db, `chats/${activeChat.id}/messages`), {
      chatId: activeChat.id,
      senderId: profile.uid,
      text,
      createdAt: new Date().toISOString()
    });
  };

  const handleSendPhoto = () => {
    alert("📁 Upload asset sandbox: Selecting high-resolution listing check photo...");
    setInput("Attached physical condition check image. No torn pages! 📔");
  };

  const offerNegotiationPrice = (offer: number) => {
    setInput(`Let's negotiate and close the deal. Here is my target price: ₹${offer}. Let me know if that works!`);
  };

  if (!profile) return null;

  return (
    <div className="flex h-[calc(100vh-8rem)] bg-zinc-50 dark:bg-zinc-950 overflow-hidden text-zinc-900 dark:text-zinc-100 p-4 gap-4">
      
      {/* Chats Threads Panel (Left Col) */}
      <div className={cn(
        "w-full md:w-80 bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 rounded-3xl flex flex-col overflow-hidden shadow-sm",
        activeChat && "hidden md:flex animate-fade-in"
      )}>
        <div className="p-4 border-b border-zinc-150 dark:border-zinc-800">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-extrabold tracking-tight">Direct Messages</h2>
            <span className="text-[10px] uppercase font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 py-1 px-2.5 rounded-full">
              Instagram style
            </span>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chat or listings..." 
              className="w-full bg-zinc-50 dark:bg-zinc-800 text-xs rounded-xl pl-9 pr-4 py-2 outline-none border border-zinc-200 dark:border-zinc-700/60"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-zinc-100 dark:divide-zinc-800/60">
          {chats.length === 0 ? (
            <div className="p-8 text-center text-zinc-400 text-xs">No active negotiation chat rooms.</div>
          ) : (
            chats
              .filter(chat => chat.lastMessage?.toLowerCase().includes(searchQuery.toLowerCase()))
              .map(chat => {
                const isSelected = activeChat?.id === chat.id;
                const contactName = chat.id === 'mock-chat-1' ? 'Esha Verma' : 'Prof. Sen';
                const contactRole = chat.id === 'mock-chat-1' ? 'Student' : 'Professor';
                
                return (
                  <button 
                    key={chat.id}
                    onClick={() => setActiveChat(chat)}
                    className={cn(
                      "w-full p-4 flex gap-3 text-left transition-all border-l-4 cursor-pointer",
                      isSelected 
                        ? "bg-emerald-50/10 border-l-emerald-500" 
                        : "border-l-transparent hover:bg-zinc-50 dark:hover:bg-zinc-850"
                    )}
                  >
                    <div className="w-11 h-11 bg-zinc-100 dark:bg-zinc-800 rounded-full shrink-0 overflow-hidden shadow-inner relative">
                      <img src={`https://picsum.photos/seed/${chat.id}/120/120`} alt="" referrerPolicy="no-referrer" />
                      <div className="absolute right-0 bottom-0 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-zinc-900 rounded-full" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-baseline mb-0.5">
                        <span className="font-extrabold text-xs text-zinc-900 dark:text-zinc-50 truncate">
                          {contactName} <span className="text-[9px] text-zinc-400 font-bold">({contactRole})</span>
                        </span>
                        <span className="text-[9px] text-zinc-400">Active</span>
                      </div>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate leading-snug">{chat.lastMessage}</p>
                    </div>
                  </button>
                );
              })
          )}
        </div>
      </div>

      {/* Message Chat Screen View (Right Col) */}
      <AnimatePresence>
        {activeChat ? (
          <motion.div 
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 15 }}
            className="flex-1 bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 rounded-3xl flex flex-col overflow-hidden shadow-sm"
          >
            {/* Header profile line */}
            <div className="p-4 border-b border-zinc-150 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/50 dark:bg-zinc-900/50">
              <div className="flex items-center gap-3">
                <button onClick={() => setActiveChat(null)} className="md:hidden p-1.5 hover:bg-zinc-100 rounded-lg">
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="w-10 h-10 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden relative shadow-inner">
                  <img src={`https://picsum.photos/seed/${activeChat.id}/120/120`} alt="" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <h4 className="font-extrabold text-xs text-zinc-900 dark:text-zinc-50 leading-tight">
                    {activeChat.id === 'mock-chat-1' ? 'Esha Verma' : 'Prof. Sen'}
                  </h4>
                  <p className="text-[9px] text-emerald-500 font-bold uppercase tracking-widest mt-0.5">Secure Endpoint Enabled</p>
                </div>
              </div>
              <button className="p-2 text-zinc-400 hover:text-zinc-800 dark:hover:text-white rounded-lg">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>

            {/* Negotiation Tool Block (resuming HTML user request for negotiation/pricing verify) */}
            {negotiatingBook && (
              <div className="bg-zinc-50 dark:bg-zinc-850 p-3.5 border-b border-zinc-150 dark:border-zinc-850/80 flex flex-col md:flex-row items-baseline md:items-center justify-between gap-3 text-xs">
                <div className="space-y-0.5">
                  <p className="text-[9px] text-indigo-500 font-extrabold uppercase tracking-widest">Active Chat Negotiation</p>
                  <p className="font-bold text-zinc-850 dark:text-zinc-100">{negotiatingBook.title}</p>
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                  <button 
                    onClick={() => offerNegotiationPrice(180)}
                    className="flex-1 md:flex-initial bg-white dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 hover:border-emerald-500 text-zinc-800 dark:text-zinc-100 font-bold px-3 py-1.5 rounded-xl text-[10px]"
                  >
                    Suggest ₹180
                  </button>
                  <button 
                    onClick={() => offerNegotiationPrice(150)}
                    className="flex-1 md:flex-initial bg-white dark:bg-zinc-800 border-2 border-zinc-200 dark:border-zinc-700 hover:border-emerald-500 text-zinc-800 dark:text-zinc-100 font-bold px-3 py-1.5 rounded-xl text-[10px]"
                  >
                    Suggest ₹150
                  </button>
                </div>
              </div>
            )}

            {/* Message bubbles viewport */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-zinc-50/10 scrollbar-hide">
              {messages.map((msg, i) => {
                const isMe = msg.senderId === profile.uid;
                return (
                  <div key={msg.id} className={cn("flex items-start gap-2 max-w-[80%]", isMe ? "ml-auto flex-row-reverse" : "mr-auto")}>
                    <div className={cn(
                      "w-7 h-7 rounded-full overflow-hidden shrink-0 shadow-inner",
                      isMe ? "bg-zinc-100" : "bg-emerald-100"
                    )}>
                      <img src={`https://picsum.photos/seed/${msg.senderId}/100/100`} alt="" referrerPolicy="no-referrer" />
                    </div>
                    <div className="space-y-1">
                      <div className={cn(
                        "p-3.5 rounded-2xl text-xs leading-relaxed shadow-sm",
                        isMe 
                          ? "bg-emerald-500 border border-emerald-500 text-white rounded-tr-none" 
                          : "bg-white dark:bg-zinc-805 border border-zinc-150 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 rounded-tl-none"
                      )}>
                        {msg.text}
                      </div>
                      <div className={cn("text-[9px] text-zinc-400 font-medium px-2 flex items-center gap-1", isMe ? "justify-end" : "justify-start")}>
                        <span>{format(new Date(msg.createdAt), 'hh:mm a')}</span>
                        {isMe && <CheckCheck className="w-3.5 h-3.5 text-emerald-500" />}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Response action inputs */}
            <div className="p-3 bg-white dark:bg-zinc-900 border-t border-zinc-150 dark:border-zinc-800">
              <div className="flex items-center gap-1.5 bg-zinc-50 dark:bg-zinc-800 p-2 rounded-2xl border border-zinc-200 dark:border-zinc-700">
                <button 
                  onClick={handleSendPhoto}
                  className="p-2 text-zinc-400 hover:text-emerald-550 hover:bg-white dark:hover:bg-zinc-750 rounded-xl transition-all"
                  title="Share Listing Image Check"
                >
                  <ImageIcon className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => setInput("Can you coordinate doorstep collection tomorrow? ⏱️")}
                  className="p-2 text-zinc-400 hover:text-emerald-555 hover:bg-white dark:hover:bg-zinc-750 rounded-xl transition-all"
                  title="Quick schedule"
                >
                  <Paperclip className="w-4 h-4" />
                </button>
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Enter secure message, negotiate or check photos..." 
                  className="flex-1 bg-transparent border-none outline-none text-xs font-semibold px-2 text-zinc-850 dark:text-zinc-50 placeholder-zinc-400"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim()}
                  className="p-2 bg-emerald-500 text-white rounded-xl disabled:opacity-30 cursor-pointer shadow-md shadow-emerald-500/10"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="hidden md:flex flex-1 items-center justify-center text-zinc-400 flex-col gap-4 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-outer">
            <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center text-3xl shadow-inner">
              💬
            </div>
            <div className="text-center space-y-1 max-w-sm">
              <h4 className="font-extrabold text-sm text-zinc-900 dark:text-zinc-100">Direct Negotiating Channel</h4>
              <p className="text-xs text-zinc-500">
                Select an active student or store chat to coordinate textbook handover, request high-res binding condition photos, and securely coordinate UPI verification.
              </p>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
