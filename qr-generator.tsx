"use client";

import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";

type QrType = "url" | "text" | "whatsapp" | "wifi" | "vcard";

export function QRGenerator() {
  const [type, setType] = useState<QrType>("url");
  const [value, setValue] = useState("https://google.com");
  const [fgColor, setFgColor] = useState("#000000");
  const [bgColor, setBgColor] = useState("#ffffff");
  const [downloadFormat, setDownloadFormat] = useState<"png" | "svg">("png");

  const downloadQR = () => {
    const canvas = document.getElementById("custom-qr") as HTMLCanvasElement;
    if (!canvas) return;
    
    // PNG ya SVG download logic
    const url = canvas.toDataURL(downloadFormat === "svg" ? "image/svg+xml" : "image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = `qrcode-${Date.now()}.${downloadFormat}`;
    link.click();
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-gray-50 rounded-xl shadow-md max-w-2xl mx-auto my-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Premium QR Code Generator</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
        <div className="space-y-4">
          <select value={type} onChange={(e) => setType(e.target.value as QrType)} className="w-full p-2 border rounded-md text-black">
            <option value="url">URL / Website</option>
            <option value="text">Plain Text</option>
            <option value="whatsapp">WhatsApp</option>
            <option value="wifi">WiFi Network</option>
          </select>

          <input 
            type="text" 
            onChange={(e) => setValue(e.target.value)} 
            className="w-full p-2 border rounded-md text-black" 
            placeholder="Enter content here..." 
          />
        </div>

        <div className="flex flex-col items-center bg-white p-4 rounded-lg shadow-inner">
          <QRCodeCanvas id="custom-qr" value={value} size={200} fgColor={fgColor} bgColor={bgColor} level="H" />
          
          <div className="mt-4 flex gap-4">
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="radio" checked={downloadFormat === "png"} onChange={() => setDownloadFormat("png")} /> PNG
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input type="radio" checked={downloadFormat === "svg"} onChange={() => setDownloadFormat("svg")} /> SVG
            </label>
          </div>

          <button onClick={downloadQR} className="mt-4 bg-blue-600 text-white py-2 px-6 rounded-md hover:bg-blue-700 transition">
            Download {downloadFormat.toUpperCase()}
          </button>
        </div>
      </div>
    </div>
  );
}