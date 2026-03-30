import {
  AfterViewInit,
  Component,
  ElementRef,
  inject,
  input,
  signal,
  ViewChild,
} from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { min } from 'rxjs';
import { ChatComponent } from '../chat.component';

@Component({
  selector: 'app-chat-input',
  standalone: true,
  imports: [ReactiveFormsModule, MatIconModule],
  templateUrl: './chat-input.component.html',
  styleUrl: './chat-input.component.scss',
})
export class ChatInput implements AfterViewInit {
  @ViewChild('textarea') textarea!: ElementRef<HTMLTextAreaElement>;

  chatComponent = inject(ChatComponent);

  form = signal(
    new FormGroup({
      inputValue: new FormControl(''),
    }),
  );

  addMessage() {
    this.chatComponent.addUserMessage({
      origin: 'user',
      content: this.form().value.inputValue || 'No message available',
    });
  }

  onEnter(event: Event) {
    event.preventDefault();
    this.addMessage();
    this.form().reset();
  }

  ngAfterViewInit() {
    this.autoResize(this.textarea.nativeElement);
  }

  manageInput(textarea: HTMLTextAreaElement) {
    this.autoResize(textarea);
  }

  autoResize(textarea: HTMLTextAreaElement) {
    const minHeight = 1 * 16;
    const maxHeight = 20 * 16;

    textarea.style.height = minHeight + 'px';

    let newHeight = textarea.scrollHeight;
    if (newHeight < minHeight) newHeight = minHeight;
    if (newHeight > maxHeight) newHeight = maxHeight;

    textarea.style.height = newHeight + 'px';
    textarea.style.overflowY = newHeight >= maxHeight ? 'auto' : 'hidden';
  }
}
