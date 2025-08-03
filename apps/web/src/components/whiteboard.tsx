'use client';

import { useEffect, useRef, useState } from "react";
import io from "socket.io-client";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const socket = io("http://localhost:4000");

export default function Whiteboard() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [drawing, setDrawing] = useState(false);

  useEffect(() => {
    // Fill canvas background with white
    const canvas = canvasRef.current;
    if (canvas) { 
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "white";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }

    const handler = ({ x, y }: { x: number; y: number }) => {
      const ctx = canvasRef.current?.getContext("2d");
      if (ctx) {
        ctx.fillStyle = "black";
        ctx.fillRect(x, y, 2, 2);
      }
    };

    socket.on("draw", handler);

    return () => {
      socket.off("draw", handler);
    };
  }, []);

  const draw = (e: React.MouseEvent) => {
    if (!drawing) return;
    const rect = canvasRef.current!.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    socket.emit("draw", { x, y });

    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "black";
      ctx.fillRect(x, y, 2, 2);
    }
  };

  return (
    <Card className="w-full max-w-4xl shadow-lg">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Collaborative Whiteboard</CardTitle>
      </CardHeader>
      <CardContent className="flex justify-center items-center">
        <canvas
          ref={canvasRef}
          width={800}
          height={600}
          onMouseDown={() => setDrawing(true)}
          onMouseUp={() => setDrawing(false)}
          onMouseMove={draw}
          className="border-2 border-gray-300 rounded-md bg-white"
        />
      </CardContent>
    </Card>
  );
}
