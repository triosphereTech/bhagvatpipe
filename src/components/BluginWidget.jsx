"use client";

import Script from "next/script";

export default function BluginWidget() {
  return (
    <>
      <div className="blugin-chatbot" data-widget="6b2386dcedb7fa8fc4512d23" />
      <Script src="https://blugin.cloud/widget/v1/blugin-chatbot.js" strategy="afterInteractive" onReady={() => window.BluginChatbot?.mount()} />
    </>
  );
}
