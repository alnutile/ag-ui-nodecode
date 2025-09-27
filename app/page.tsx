// app/page.tsx
"use client";

import { useState, useEffect } from "react";
import { CopilotSidebar } from "@copilotkit/react-ui";
import { useCopilotAction } from "@copilotkit/react-core";

export default function Home() {
  const [cardTitle, setCardTitle] = useState("Welcome to Your App");
  const [cardDescription, setCardDescription] = useState("This is your main content area. Click 'Open Assistant' to start chatting with the AI assistant.");
  const [buttonText, setButtonText] = useState("Get Started");
  const [isClient, setIsClient] = useState(false);

  // Ensure we're on the client side to prevent hydration issues
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Define actions that the AI can use to modify the UI
  useCopilotAction({
    name: "updateCard",
    description: "Update the main content card with new title, description, or button text",
    parameters: [
      {
        name: "title",
        type: "string",
        description: "The new title for the card",
        required: false,
      },
      {
        name: "description", 
        type: "string",
        description: "The new description for the card",
        required: false,
      },
      {
        name: "buttonText",
        type: "string", 
        description: "The new text for the button",
        required: false,
      },
    ],
    handler: async ({ title, description, buttonText }) => {
      if (title) setCardTitle(title);
      if (description) setCardDescription(description);
      if (buttonText) setButtonText(buttonText);
    },
  });

  return (
    <div className="flex h-screen">
      {/* Main Content Area - Left Side */}
      <div className="flex-1 flex flex-col bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-20 left-20 w-32 h-32 bg-blue-400 rounded-full blur-3xl"></div>
          <div className="absolute top-40 right-32 w-24 h-24 bg-indigo-400 rounded-full blur-2xl"></div>
          <div className="absolute bottom-32 left-1/3 w-40 h-40 bg-purple-400 rounded-full blur-3xl"></div>
        </div>

        {/* Header */}
        <div className="p-6 border-b border-gray-200/50 bg-white/90 backdrop-blur-sm relative z-10">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold text-gray-900">Your Main Content</h1>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">AI Ready</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center p-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto">
            <div className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 p-8 mb-8">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{cardTitle}</h2>
              <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                {cardDescription}
              </p>
              <button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                {buttonText}
              </button>
            </div>

            {/* Additional Content Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Interactive AI</h3>
                <p className="text-sm text-gray-600">Chat with the AI to customize this interface in real-time</p>
              </div>

              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-6 border border-white/20 shadow-lg">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Dynamic Updates</h3>
                <p className="text-sm text-gray-600">Watch as the AI modifies content and styling instantly</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CopilotKit Sidebar - Right Side - Only render on client */}
      {isClient && (
        <CopilotSidebar
          instructions="You are a helpful AI assistant. You can help the user by updating the main content card. You have access to an 'updateCard' action that can change the title, description, or button text of the main card. Use this to help the user customize their interface."
          defaultOpen={false}
          labels={{
            title: "AI Assistant",
            initial: "Hi! I'm your AI assistant. I can help you update the main content card. Try asking me to change the title to 'Hello World' or modify the description!",
          }}
          className="sidebar-container"
        >
          <div className="p-4">
            <p className="text-sm text-gray-600">
              I can help you update the main content area. Try asking me to change the card title, description, or button text!
            </p>
          </div>
        </CopilotSidebar>
      )}
    </div>
  );
}
