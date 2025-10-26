import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';
import { MessagesService } from '../../services/messages-service';

@Component({
  selector: 'app-messages',
  imports: [FontAwesomeModule],
  templateUrl: './messages.html',
  styleUrl: './messages.css'
})
export class Messages {
  faTimes = faTimes;

  constructor(public messagesService: MessagesService){}
}
