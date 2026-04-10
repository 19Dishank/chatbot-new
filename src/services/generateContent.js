import { openrouterClient } from "../configs/openrouterClient";
import { SYSTEM_PROMPT } from "../constants/system-prompt";

export const generateContent = async (
  message,
  model,
  conversationHistory = [
    {
      role: "system",
      content: SYSTEM_PROMPT,
    },
    {
      role: "user",
      request: "Hi",
      response: "Hello!",
    },
  ],
) => {
  try {
    const messages = [];

    // check system prompt exists exactly once
    const hasSystemMessage = conversationHistory.some(
      (item) => item.role === "system",
    );

    if (!hasSystemMessage) {
      messages.push({
        role: "system",
        content: SYSTEM_PROMPT,
      });
    }

    // Add history
    conversationHistory.forEach((item) => {
      if (item.role === "system") {
        messages.push(item);
      } else {
        if (item.request) {
          messages.push({
            role: "user",
            content: item.request,
          });
        }
        if (item.response) {
          messages.push({
            role: "assistant",
            content: item.response,
          });
        }
      }
    });

    // Current message
    messages.push({
      role: "user",
      content: message,
    });
    // console.log(message);
    // console.log(messages);
    // console.log(conversationHistory);
    // console.log("generateContent.js ", model);
    const response = await openrouterClient.post("/chat/completions", {
      // model: "openai/gpt-oss-120b:free",
      // model: "google/gemma-3-27b-it:free",
      // model: "nvidia/nemotron-3-super-120b-a12b:free",
      model,
      messages,
      temperature: 0.7,
      max_tokens: 2000,
    });
    // console.log(response);
    return response.data.choices[0].message.content;
  } catch (error) {
    console.error("[OpenRouter] Error:", error);
    throw error;
  }
};
