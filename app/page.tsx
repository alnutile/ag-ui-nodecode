// app/page.tsx
"use client";

import { useState } from "react";
import { CopilotSidebar } from "@copilotkit/react-ui";
import { useCopilotAction } from "@copilotkit/react-core";

export default function Home() {
  const [cardTitle, setCardTitle] = useState("Welcome to Your App");
  const [cardDescription, setCardDescription] = useState("This is your main content area. Click 'Open Assistant' to start chatting with the AI assistant.");
  const [buttonText, setButtonText] = useState("Get Started");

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
      <div className="flex-1 flex flex-col bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 bg-white/80 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-semibold text-gray-900">Your Main Content</h1>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex items-center justify-center p-6">
          <div className="text-center">
            <div className="bg-white rounded-xl shadow-lg p-8 max-w-md mx-auto">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 mb-2">{cardTitle}</h2>
              <p className="text-gray-600 mb-6">
                {cardDescription}
              </p>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition-colors">
                {buttonText}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CopilotKit Sidebar - Right Side */}
      <CopilotSidebar
        instructions="You are a helpful AI assistant. You can help the user by updating the main content card. You have access to an 'updateCard' action that can change the title, description, or button text of the main card. Use this to help the user customize their interface."
        defaultOpen={false}
        labels={{
          title: "AI Assistant",
          initial: "Hi! I'm your AI assistant. I can help you update the main content card. Try asking me to change the title to 'Hello World' or modify the description!",
        }}
        className="w-80 border-l border-gray-200"
      >
        <div className="p-4">
          <p className="text-sm text-gray-600">
            I can help you update the main content area. Try asking me to change the card title, description, or button text!
          </p>
        </div>
      </CopilotSidebar>
    </div>
  );
}
