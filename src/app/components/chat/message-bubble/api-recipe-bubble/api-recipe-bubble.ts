import { Component, input } from '@angular/core';

@Component({
  selector: 'app-api-recipe-bubble',
  imports: [],
  templateUrl: './api-recipe-bubble.html',
  styleUrl: './api-recipe-bubble.scss',
})
export class ApiRecipeBubble {
  message = input<string>('');
}
