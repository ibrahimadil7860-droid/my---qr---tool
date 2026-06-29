"use client";

import { useMemo, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

type QrType = "url" | "text" | "wifi" | "email" | "phone";

export function QRGenerator() {
  const [type, setType] = useState<QrType>("url");
  const [value, setValue] = useState("https://google.com");
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");

  const qrValue = useMemo(() => value, [value]);

  const downloadQR = () => {
    const canvas = document.getElementById("custom-qr") as HTMLCanvasElement;
    if (!canvas) return;
    const url = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = url;
    a.download = "premium-qr-code.png";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] items-center text-white text-left">
      <div className="space-y-4">
        <label className="text-sm font-medium text-zinc-400">Select Type</label>
        <div className="flex flex-wrap gap-2">
          {["url", "text", "wifi", "email", "phone"].map((item) => (
            <button
              key={item}
              onClick={() => setType(item as QrType)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                type === item ? "bg-white text-black" : "bg-white/10 text-white/80 hover:bg-white/20"
              }`}
            >
              {item.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-zinc-400">Enter Content</label>
          <input
            className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-white/30 transition-all"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Yahan apna link ya text likhein..."
          />
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium text-zinc-400">Pick Colors (QR & Background)</label>
          <div className="grid grid-cols-2 gap-3">
            <input
              type="color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              className="h-12 w-full rounded-xl cursor-pointer bg-transparent border border-white/10"
            />
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="h-12 w-full rounded-xl cursor-pointer bg-transparent border border-white/10"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center gap-4 rounded-3xl bg-zinc-900 p-6 border border-white/5">
        <div className="p-4 bg-white rounded-2xl">
          <QRCodeCanvas 
            id="custom-qr"
            value={qrValue} 
            size={200} 
            fgColor={fgColor} 
            bgColor={bgColor} 
            includeMargin 
          />
        </div>
        <button
          onClick={downloadQR}
          className="w-full py-2.5 bg-white text-black font-bold text-sm rounded-xl hover:bg-zinc-200 transition-all shadow-md"
        >
          📥 Download PNG
        </button>
      </div>
    </div>
  );
}