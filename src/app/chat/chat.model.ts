/** Defines the structure of a single message in the chat history. */
export interface ChatMessage {
  text: string;
  sender: 'user' | 'gemini';
}

/** Defines the expected response body from the Node.js backend. */
export interface ChatResponse {
  text: string;
}
