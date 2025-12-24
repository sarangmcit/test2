"use client";
import { useEffect, useRef, useState } from 'react';
import { BrowserMultiFormatReader } from '@zxing/library';
import { QRCodeCanvas } from 'qrcode.react';

export default function Home() {
  const [scanResult, setScanResult] = useState('');
  const [textToGen, setTextToGen] = useState('https://google.com');
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const codeReader = new BrowserMultiFormatReader();
    
    if (videoRef.current) {
      codeReader.decodeFromVideoDevice(null, videoRef.current, (result, err) => {
        if (result) setScanResult(result.getText());
      });
    }

    return () => codeReader.reset();
  }, []);

  return (
    <main className="flex flex-col items-center p-6 gap-8">
      <h1 className="text-2xl font-bold">PWA QR Scanner</h1>

      {/* 1. QR 생성 섹션 */}
      <div className="flex flex-col items-center gap-4 p-4 border rounded-xl">
        <h2 className="font-semibold">QR 코드 생성</h2>
        <QRCodeCanvas value={textToGen} size={200} />
        <input 
          className="border p-2 text-black"
          value={textToGen} 
          onChange={(e) => setTextToGen(e.target.value)} 
        />
      </div>

      {/* 2. QR 스캔 섹션 (카메라) */}
      <div className="flex flex-col items-center gap-4 p-4 border rounded-xl w-full max-w-sm">
        <h2 className="font-semibold">QR 코드 스캔</h2>
        <video ref={videoRef} className="w-full rounded-lg bg-black" playsInline />
        <div className="bg-gray-100 p-2 w-full break-all">
          <strong>결과:</strong> {scanResult || "QR을 비춰주세요"}
        </div>
      </div>
    </main>
  );
}