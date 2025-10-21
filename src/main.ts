// src/main.ts
import { createApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { ChatComponent } from './app/chat/chat.component';
import { createCustomElement } from '@angular/elements';

(async () => {
  // 1. Create the application (including providers like HttpClient)
  const app = await createApplication(appConfig);

  // 2. Define the Custom Element using the ChatComponent
  const ChatbotElement = createCustomElement(ChatComponent, {
    injector: app.injector,
  });

  // 3. Register the custom tag with the browser
  customElements.define('floating-chatbot-widget', ChatbotElement);
})();
