import { Component, input } from '@angular/core';

@Component({
  selector: 'app-api-bubble',
  imports: [],
  templateUrl: './api-bubble.html',
  styleUrl: './api-bubble.scss',
})
export class ApiBubble {
  message = input<string>('');
}
