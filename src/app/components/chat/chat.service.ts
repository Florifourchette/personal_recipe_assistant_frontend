import { inject, Injectable, signal } from '@angular/core';
import { ChatAPIService } from './chat.api.service';
import { ChatValidationsComponent } from './chat.validator';
import { getError } from '../../utils/getError';
import { Message } from '../../assets/models/message.model';
import { idText } from 'typescript';
import welcomingOptions from '../../assets/json/welcomingOptions.json';

@Injectable({ providedIn: 'root' })
export class ChatService {
  private chatAPIService = inject(ChatAPIService);

  welcomingOptions = welcomingOptions;

  messages = signal<Message[]>([]);

  addMessage = (message: Message) => {
    this.messages.set([...this.messages(), message]);
  };

  delayMessage(message: Message, delay: number) {
    setTimeout(() => {
      this.addMessage(message);
    }, delay);
  }

  getResponseForOption(idText: string): string {
    const option = this.welcomingOptions.find(
      (option) => option.idText === idText,
    );
    return option ? option.answer : 'Invalid choice';
  }

  private reply(content: string) {
    this.delayMessage({ origin: 'api', content }, 1000);
  }

  addUserMessage(message: { origin: string; content: string }) {
    this.addMessage({
      origin: message.origin,
      content: message.content || 'No message available',
    });

    this.chatAPIService
      .getRecipeSuggestions(this.messages().at(-1)?.content || '')
      .subscribe({
        next: (res) => {
          this.reply(res[0]?.name || 'No recipe suggestions available');
        },
        error: () =>
          this.reply(
            'The answer of the API call will be here, but the API is not implemented yet.',
          ),
      });
  }
}
