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
import { UserBubble } from './user-bubble/user-bubble';
import { ApiBubble } from './api-bubble/api-bubble';
import { ApiRecipeBubble } from './api-recipe-bubble/api-recipe-bubble';

@Component({
  selector: 'app-message-bubble',
  imports: [UserBubble, ApiBubble, ApiRecipeBubble],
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
