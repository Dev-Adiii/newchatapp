"use client";

import { useEffect, useState } from "react";
import { db } from "../lib/firebase";
import {
  collection,
  addDoc,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from "firebase/firestore";

export default function Home() {
  const [name, setName] = useState("");
  const [joined, setJoined] = useState(false);
  const [msg, setMsg] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "messages"), orderBy("createdAt"));
    const unsub = onSnapshot(q, (snapshot) => {
      setMessages(snapshot.docs.map((doc) => doc.data()));
    });
    return () => unsub();
  }, []);

  const sendMessage = async () => {
    if (!msg.trim()) return;

    await addDoc(collection(db, "messages"), {
      text: msg,
      name: name,
      createdAt: serverTimestamp(),
    });

    setMsg("");
  };

  if (!joined) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Join Chat</h1>
        <input
          className="border p-2 rounded"
          placeholder="Enter your name"
          onChange={(e) => setName(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={() => setJoined(true)}
        >
          Join
        </button>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {messages.map((m, i) => (
          <div key={i} className="border p-2 rounded">
            <strong>{m.name}:</strong> {m.text}
          </div>
        ))}
      </div>

      <div className="p-4 flex gap-2">
        <input
          className="flex-1 border p-2 rounded"
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          placeholder="Type message..."
        />
        <button
          className="bg-green-500 text-white px-4 rounded"
          onClick={sendMessage}
        >
          Send
        </button>
      </div>
    </div>
  );
}