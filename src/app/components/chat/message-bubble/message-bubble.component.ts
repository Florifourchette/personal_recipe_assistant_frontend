import {
  Component,
  computed,
  inject,
  input,
  Input,
  signal,
} from '@angular/core';
import { ChatAPIService } from '../chat.api.service';
import { ChatComponent } from '../chat.component';

@Component({
  selector: 'app-message-bubble',
  imports: [],
  templateUrl: './message-bubble.component.html',
  styleUrl: './message-bubble.component.scss',
})
export class MessageBubble {
  chatComponent = inject(ChatComponent);

  messages = input([
    {
      origin: 'user',
      content: 'Loading message...',
    },
  ]);

  chatAPIService = inject(ChatAPIService);
}
