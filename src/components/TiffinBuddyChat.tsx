import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, MessageCircle, Sparkles, Volume2, HelpCircle } from "lucide-react";

interface Message {
  id: string;
  sender: "user" | "buddy";
  text: string;
}

interface TiffinBuddyChatProps {
  onAddPoints: (pts: number) => void;
}

export default function TiffinBuddyChat({ onAddPoints }: TiffinBuddyChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      sender: "buddy",
      text: "HELLO FRIEND! I'm Tiffin Buddy, your school nutrition partner! 🍱 Ask me anything about fruits, veggies or healthy lunch box superpowers!"
    }
  ]);
  const [userInput, setUserInput] = useState("");
  const [characterToggle, setCharacterToggle] = useState<string>("Tiffin Buddy");
  const [isLoading, setIsLoading] = useState(false);
  const [questionsCount, setQuestionsCount] = useState(0);

  const messageListRef = useRef<HTMLDivElement>(null);

  const presets = [
    { text: "Why is broccoli green? 🥦", prompt: "Why is broccoli green? Explain like I am 6." },
    { text: "What builds strong bones? 🧀", prompt: "How does paneer or milk help build strong bones for school playground play?" },
    { text: "Do apples actually float? 🍎", prompt: "Why do apple slices float in water? Is there secret air inside?" },
    { text: "How does a sandwich give me power? 🥪", prompt: "How does whole wheat sandwich bread give me steady playground energy?" }
  ];

  const scrollToBottom = () => {
    if (messageListRef.current) {
      messageListRef.current.scrollTo({
        top: messageListRef.current.scrollHeight,
        behavior: "smooth"
      });
    }
  };

  useEffect(() => {
    // A microtask delay ensures react finishes layout rendering of the new message bubble.
    const timer = setTimeout(() => {
      scrollToBottom();
    }, 50);
    return () => clearTimeout(timer);
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    // Append User Message
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: textToSend
    };

    setMessages((prev) => [...prev, userMsg]);
    setUserInput("");
    setIsLoading(true);
    
    // Reward points for ask
    setQuestionsCount((prev) => prev + 1);
    onAddPoints(20);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: textToSend,
          character: characterToggle
        })
      });

      const data = await response.json();
      
      const buddyMsg: Message = {
        id: `buddy-${Date.now()}`,
        sender: "buddy",
        text: data.reply || "Oops! My cooking system is warming up. Eat some crunchy apples while I restart! 🍎"
      };

      setMessages((prev) => [...prev, buddyMsg]);
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages((prev) => [
        ...prev,
        {
          id: `buddy-error-${Date.now()}`,
          sender: "buddy",
          text: "Oh no! Tiffin Buddy's antenna drifted off for a minute. Let's build a sandwich while we wait! 🥪"
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-slate-50 border-4 border-sky-200 rounded-[2rem] overflow-hidden flex flex-col h-[500px] shadow-inner">
      
      {/* Bot Chat Header controls */}
      <div className="bg-sky-400 p-4 shrink-0 flex flex-col sm:flex-row items-center justify-between gap-3 text-white">
        <div className="flex items-center gap-2">
          <MessageCircle className="w-5 h-5 fill-white text-sky-400" />
          <div>
            <span className="font-black text-sm tracking-wider uppercase block">AI Tiffin Buddy Chat 🤖</span>
            <span className="text-[10px] opacity-90 block">Speaking with: <span className="font-extrabold text-yellow-300">{characterToggle}</span></span>
          </div>
        </div>

        {/* Dynamic character selector */}
        <div className="flex gap-1 overflow-x-auto max-w-full pb-1 sm:pb-0 sm:flex-wrap sm:justify-end no-scrollbar">
          {["Tiffin Buddy", "Captain Carrot 🥕", "Super Sandwich 🥪", "Princess Apple 🍎", "Ninja Idli 🍘"].map((char) => {
            const shortName = char.split(" ")[0];
            const isSelected = characterToggle.startsWith(shortName);
            return (
              <button
                key={char}
                onClick={() => setCharacterToggle(char)}
                className={`px-2.5 py-1 text-[10px] font-black rounded-full border transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  isSelected 
                    ? "bg-yellow-300 text-slate-800 border-yellow-400 shadow-sm font-black" 
                    : "bg-sky-500 hover:bg-sky-600 text-white border-sky-300"
                }`}
              >
                {shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Messages list scroll viewport */}
      <div 
        ref={messageListRef}
        className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0 bg-white"
      >
        
        {messages.map((msg) => {
          const isBuddy = msg.sender === "buddy";
          return (
            <div
              key={msg.id}
              className={`flex ${isBuddy ? "justify-start" : "justify-end"}`}
            >
              <div
                className={`max-w-[85%] px-4 py-2.5 rounded-2xl border-2 text-sm relative ${
                  isBuddy
                    ? "bg-sky-50 border-sky-100 text-slate-800 rounded-tl-sm font-semibold"
                    : "bg-orange-500 border-orange-700 text-white rounded-tr-sm font-bold"
                }`}
              >
                
                {/* Voice-like icon for buddy quotes */}
                {isBuddy && (
                  <span className="text-[10px] tracking-wider font-extrabold uppercase text-sky-500 block mb-0.5">
                    🔊 Mascot Quote
                  </span>
                )}

                <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
              </div>
            </div>
          );
        })}

        {/* Loading Bubble */}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-100 border-slate-200 border-2 px-4 py-2.5 rounded-2xl rounded-tl-sm flex items-center gap-1.5 text-xs text-slate-500 font-bold">
              <Sparkles className="w-4 h-4 text-orange-500 animate-spin" />
              <span>Tiffin Buddy is thinking of yummy nutrition words...</span>
            </div>
          </div>
        )}
      </div>

      {/* Quick Help Presets row */}
      {questionsCount < 3 && (
        <div className="bg-sky-50 p-2 border-t border-sky-100 shrink-0 select-none">
          <p className="text-[10px] font-black text-sky-700 uppercase px-2 mb-1 flex items-center gap-1">
            <HelpCircle className="w-3.5 h-3.5" /> Tap a preset question to ask:
          </p>
          <div className="flex gap-1.5 overflow-x-auto pb-1 px-1">
            {presets.map((p, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(p.prompt)}
                disabled={isLoading}
                className="shrink-0 py-1 px-2.5 bg-white border border-sky-200 hover:border-sky-400 text-slate-700 hover:text-slate-900 transition-colors rounded-full text-[10px] font-bold shadow-sm"
              >
                {p.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Message input bar */}
      <div className="p-3 bg-slate-100 border-t-2 border-slate-200 shrink-0 flex gap-2">
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") handleSendMessage(userInput);
          }}
          disabled={isLoading}
          placeholder="Ask me: Why eat carrots? / How to make paratha?"
          className="flex-1 bg-white border-2 border-slate-200 focus:border-sky-400 rounded-xl px-4 py-2 text-sm text-slate-800 font-semibold focus:outline-none"
        />
        <button
          onClick={() => handleSendMessage(userInput)}
          disabled={isLoading || !userInput.trim()}
          className="p-2 py-2.5 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-extrabold rounded-xl border-b-2 border-orange-700 transition-all flex items-center justify-center cursor-pointer"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>

      {/* Interactive reward feedback label */}
      <span className="text-[10px] font-bold text-center text-slate-400 py-1 bg-slate-50 shrink-0">
        Every question rewards you with <span className="text-emerald-500 font-extrabold">+20 ⭐</span> points! Questions asked: {questionsCount}
      </span>

    </div>
  );
}
