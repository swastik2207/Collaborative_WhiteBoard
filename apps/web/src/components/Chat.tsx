'use client';

import { useEffect, useState } from "react";
import io from "socket.io-client";
import { ChatMessage } from "types";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

const socket = io("http://localhost:4000");

export default function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const handleMessage = (msg: ChatMessage) => {
      setMessages((prev) => [...prev, msg]);
    };

    socket.on("chatMessage", handleMessage);
    return () => {
      socket.off("chatMessage", handleMessage);
    };
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;
    socket.emit("chatMessage", input);
    setInput("");
  };

  return (
    <Card className="w-80 h-[500px] flex flex-col shadow-md">
      <CardHeader className="border-b">
        <CardTitle className="text-lg font-semibold">Chat</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col flex-1 p-4">
        {/* Messages Area */}
        <ScrollArea className="flex-1 mb-4 pr-2">
          {messages.map((msg, i) => (
            <div key={i} className="mb-2">
              <span className="font-bold text-sm text-blue-600">
                {msg.id.slice(0, 4)}
              </span>
              : {msg.text}
              <span className="text-xs text-gray-500 ml-2">
                {new Date(msg.time).toLocaleTimeString()}
              </span>
            </div>
          ))}
        </ScrollArea>

        {/* Input + Send Button */}
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex-1"
          />
          <Button onClick={sendMessage}>Send</Button>
        </div>
      </CardContent>
    </Card>
  );
}
