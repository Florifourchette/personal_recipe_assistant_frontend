import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MessageBubble } from './components/chat/message-bubble/message-bubble.component';
import { ChatInput } from './components/chat/chat-input/chat-input.component';
import { HistoryComponent } from './components/history/history.component';
import { ChatComponent } from './components/chat/chat.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ChatComponent, HistoryComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('personal-recipe-assistant-frontend');
}
