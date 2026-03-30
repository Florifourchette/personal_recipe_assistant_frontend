import { Injectable } from '@angular/core';
import { Message } from '../../assets/models/message.model';

@Injectable({ providedIn: 'root' })
export class ChatValidationsComponent {
  validateMessage(
    message: { origin: string; content: string },
    messages: Message[],
  ): string {
    if (
      messages.length === 1 &&
      message.content !== '1' &&
      message.content !== '2' &&
      message.content !== '3'
    ) {
      return 'invalid_choice';
    }

    if (!message.content || message.content.trim() === '') {
      return 'empty_input';
    }

    return '';
  }
}
