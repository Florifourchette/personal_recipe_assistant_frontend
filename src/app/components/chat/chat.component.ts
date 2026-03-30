import { Component, inject, signal } from '@angular/core';
import { MessageBubble } from './message-bubble/message-bubble.component';
import { ChatInput } from './chat-input/chat-input.component';
import { ChatAPIService } from './chat.api.service';
import { ChatValidationsComponent } from './chat.validator';
import { Message } from '../../assets/models/message.model';
import { getError } from '../../utils/getError';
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

  addUserMessage(message: { origin: string; content: string }) {
    this.chatService.addUserMessage(message);
  }
}
