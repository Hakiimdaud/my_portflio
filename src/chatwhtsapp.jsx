import React from "react";

function ChatButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <a
        href="https://wa.me/252614855958" 
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 px-5 py-2 bg-blue-400 hover:bg-blue-600 text-white rounded-full shadow-lg w-fit transition-all"
      >
        <i className="fa-brands fa-whatsapp text-lg"></i>
        <span className="font-medium">Chat with us</span>
      </a>
    </div>
  );
}
export default ChatButton
