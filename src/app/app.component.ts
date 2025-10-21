// src/app/app.component.ts
import { Component } from '@angular/core';
import { ChatComponent } from './chat/chat.component'; // Import the new component

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ChatComponent], // Use the chat component
  template: `
    <main>
      <app-chat></app-chat>
    </main>
  `,
  styles: [
    `
      /* Basic global styling */
      :host {
        display: block;
        padding: 0;
        margin: 0;
        background-color: #f7f7f7;
        min-height: 100vh;
      }
      main {
        display: flex;
        justify-content: center;
        align-items: center;
        padding-top: 20px;
      }
    `,
  ],
})
export class AppComponent {
  title = 'gemini-chatbot-client';
}
