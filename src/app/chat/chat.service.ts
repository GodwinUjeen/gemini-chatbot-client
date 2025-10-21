// src/app/chat/chat.service.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ChatResponse } from './chat.model';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private apiUrl = 'http://localhost:3000/api/chat';
  private sessionId: string;
  private readonly http = inject(HttpClient); // Modern injection syntax

  constructor() {
    // Generate a unique ID for the conversation session
    this.sessionId = 'chat-session-' + Date.now();
    console.log('Frontend Session ID:', this.sessionId);
  }

  /**
   * Sends the user message to the secure Node.js backend.
   * @param message The user's text prompt.
   * @returns An Observable of the ChatResponse interface.
   */
  sendChatMessage(message: string): Observable<ChatResponse> {
    const payload = {
      message: message,
      sessionId: this.sessionId, // Maintain context for multi-turn chat
    };

    // Calls the secure Node.js backend, not the Gemini API directly
    return this.http.post<ChatResponse>(this.apiUrl, payload);
  }
}
