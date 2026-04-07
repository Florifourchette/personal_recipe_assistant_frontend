import { Component, inject, signal } from '@angular/core';
import { MessageBubble } from './message-bubble/message-bubble.component';
import { ChatInput } from './chat-input/chat-input.component';
import { Message } from '../../assets/models/message.model';
import { ChatService } from './chat.service';

@Component({
  selector: 'app-chat',
  imports: [MessageBubble, ChatInput],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.scss',
})
export class ChatComponent {
  chatService = inject(ChatService);
  messages = this.chatService.messages;

  addUserMessage(message: Message) {
    this.chatService.addUserMessage(message);
  }
}
