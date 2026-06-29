"use client";

import { useMemo, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

type QrType = "url" | "text" | "wifi" | "email" | "phone";
type DownloadFormat = "png" | "jpeg";
type QrSize = 200 | 400 | 800;

export default function HomePage() {
  const [type, setType] = useState<QrType>("url");
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [format, setFormat] = useState<DownloadFormat>("png");
  const [size, setSize] = useState<QrSize>(400); // Default medium resolution

  // Input states for different types
  const [url, setUrl] = useState("https://google.com");
  const [text, setText] = useState("");
  const [wifiName, setWifiName] = useState("");
  const [wifiPass, setWifiPass] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  // Generate correct value based on selected type
  const qrValue = useMemo(() => {
    switch (type) {
      case "url": return url || "https://google.com";
      case "text": return text || "Hello World";
      case "wifi": return `WIFI:S:${wifiName};T:WPA;P:${wifiPass};;`;
      case "email": return `mailto:${email}`;
      case "phone": return `tel:${phone}`;
      default: return "https://google.com";
    }
  }, [type, url, text, wifiName, wifiPass, email, phone]);

  const downloadQR = () => {
    const canvas = document.getElementById("custom-qr") as HTMLCanvasElement;
    if (!canvas) return;

    // Canvas background fill logic for high resolution export
    const downloadCanvas = document.createElement("canvas");
    downloadCanvas.width = size;
    downloadCanvas.height = size;
    const ctx = downloadCanvas.getContext("2d");
    
    if (ctx) {
      // Background color lagayein
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, downloadCanvas.width, downloadCanvas.height);
      
      // High-quality image stretching/drawing logic
      ctx.drawImage(canvas, 0, 0, size, size);
    }

    const mimeType = format === "png" ? "image/png" : "image/jpeg";
    const urlData = downloadCanvas.toDataURL(mimeType);
    
    const a = document.createElement("a");
    a.href = urlData;
    a.download = `premium-${type}-${size}px-qr.${format}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-4">
      <div className="mx-auto max-w-4xl w-full gap-12 px-6 py-12 bg-zinc-950 border border-zinc-800 rounded-3xl p-8 shadow-2xl">
        <div className="text-center mb-10">
          <p className="mb-2 text-xs uppercase tracking-[0.3em] text-white/60">
            Premium QR Platform
          </p>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
            Create stunning QR codes instantly.
          </h1>
          <p className="mt-4 text-zinc-400 max-w-xl mx-auto">
            Free, fast, and fully customizable QR code generation with live preview, colors, and high-quality export tools.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] items-center text-white text-left">
            
            {/* LEFT: CONTROLS */}
            <div className="space-y-4">
              <label className="text-sm font-medium text-zinc-400">Select Type</label>
              <div className="flex flex-wrap gap-2">
                {(["url", "text", "wifi", "email", "phone"] as QrType[]).map((item) => (
                  <button
                    key={item}
                    onClick={() => setType(item)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                      type === item ? "bg-white text-black" : "bg-white/10 text-white/80 hover:bg-white/20"
                    }`}
                  >
                    {item.toUpperCase()}
                  </button>
                ))}
              </div>

              {/* DYNAMIC INPUTS BASED ON TYPE */}
              <div className="space-y-3">
                <label className="text-sm font-medium text-zinc-400">Enter Details</label>
                
                {type === "url" && (
                  <input
                    className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-white/30 transition-all"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://example.com"
                  />
                )}

                {type === "text" && (
                  <textarea
                    className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-white/30 transition-all h-24 resize-none"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Yahan apna lamba message ya text likhein..."
                  />
                )}

                {type === "wifi" && (
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-white/30 transition-all"
                      value={wifiName}
                      onChange={(e) => setWifiName(e.target.value)}
                      placeholder="WiFi Name (SSID)"
                    />
                    <input
                      type="password"
                      className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-white/30 transition-all"
                      value={wifiPass}
                      onChange={(e) => setWifiPass(e.target.value)}
                      placeholder="Password"
                    />
                  </div>
                )}

                {type === "email" && (
                  <input
                    type="email"
                    className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-white/30 transition-all"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="example@domain.com"
                  />
                )}

                {type === "phone" && (
                  <input
                    type="tel"
                    className="w-full rounded-2xl border border-white/10 bg-black/40 px-4 py-3 text-white outline-none focus:border-white/30 transition-all"
                    value={phone}
                    placeholder="+92 300 1234567"
                    onChange={(e) => setPhone(e.target.value)}
                  />
                )}
              </div>

              {/* COLORS SELECTION */}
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

            {/* RIGHT: PREVIEW & EXPORT CONFIG */}
            <div className="flex flex-col items-center justify-center gap-4 rounded-3xl bg-zinc-900 p-6 border border-white/5">
              <div className="p-4 bg-white rounded-2xl">
                {/* Visual rendering resolution for preview */}
                <QRCodeCanvas 
                  id="custom-qr"
                  value={qrValue} 
                  size={size === 800 ? 250 : size === 400 ? 200 : 150} 
                  fgColor={fgColor} 
                  bgColor={bgColor} 
                  includeMargin 
                />
              </div>

              {/* EXPORT SIZE RESOLUTION SELECTOR */}
              <div className="w-full space-y-1">
                <label className="text-[11px] font-medium text-zinc-500 text-left block">Export Size (Resolution)</label>
                <div className="grid grid-cols-3 gap-1 bg-black/40 p-1 rounded-xl border border-white/5">
                  {([200, 400, 800] as QrSize[]).map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`py-1 text-[10px] font-bold rounded-lg transition-all ${
                        size === s ? "bg-white/10 text-white" : "text-zinc-500 hover:text-zinc-300"
                      }`}
                    >
                      {s === 200 ? "Small" : s === 400 ? "Medium" : "HD (800px)"}
                    </button>
                  ))}
                </div>
              </div>

              {/* FORMAT SELECTOR */}
              <div className="w-full grid grid-cols-2 gap-2 bg-black/40 p-1.5 rounded-xl border border-white/5">
                {(["png", "jpeg"] as DownloadFormat[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFormat(f)}
                    className={`py-1.5 text-xs font-bold rounded-lg uppercase transition-all ${
                      format === f ? "bg-white/10 text-white" : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>

              <button
                onClick={downloadQR}
                className="w-full py-2.5 bg-white text-black font-bold text-sm rounded-xl hover:bg-zinc-200 transition-all shadow-md uppercase tracking-wider"
              >
                📥 Download .{format}
              </button>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}