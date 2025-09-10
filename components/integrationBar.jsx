"use client";

import React, { useState } from "react";
import Image from "next/image";
import { LoginForm } from "./login-form";
// 👈 import the LoginForm

const IntegrationBar = () => {
  const [activePlatform, setActivePlatform] = useState(null);

  const platforms = [
    { name: "Gmail", src: "/icons/gmail2.svg" },
    { name: "Google Drive", src: "/icons/googledrive2.png" },
    { name: "OneDrive", src: "/icons/one-drive2.png" },
    { name: "ShareBox", src: "/icons/sharepoint2.jpeg" },
    { name: "Whatsapp", src: "/icons/WhatsApp.png" },
  ];

  return (
    <>
      {/* Full Page Overlay */}
      {activePlatform && (
        <div className="fixed inset-0 bg-gray-800/70 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="w-full max-w-md p-4">
            {/* Render LoginForm inside overlay */}
            <LoginForm />

            {/* Close button */}
            <button
              onClick={() => setActivePlatform(null)}
              className="mt-4 w-full px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-900 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Integration Bar */}
      <div className="w-full py-6 bg-transparent overflow-x-auto">
        <div className="mx-auto w-full">
          <div className="flex flex-nowrap justify-evenly w-full">
            {platforms.map((platform) => (
              <button
                key={platform.name}
                onClick={() => setActivePlatform(platform.name)}
                className="flex items-center gap-2 px-5 py-3 bg-white/30 backdrop-blur-md rounded-2xl shadow-md hover:shadow-lg transition-all duration-200 flex-shrink-0"
              >
                <div className="relative w-14 h-14 rounded-full overflow-hidden bg-white/80 flex items-center justify-center">
                  <Image
                    src={platform.src}
                    alt={platform.name}
                    fill
                    className="object-contain p-2"
                  />
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-sm font-medium text-gray-900">
                    {platform.name}
                  </span>
                  <span className="text-xs text-pink-800 hover:text-blue-700 cursor-pointer">
                    Connect account
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default IntegrationBar;
