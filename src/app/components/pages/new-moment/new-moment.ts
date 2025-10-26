import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MomentForm } from "../../moment-form/moment-form";
import { MomentInterface } from '../../../MomentInterface';
import { MomentService } from '../../../services/moment-service';
import { MessagesService } from '../../../services/messages-service';

@Component({
  selector: 'app-new-moment',
  imports: [MomentForm],
  templateUrl: './new-moment.html',
  styleUrl: './new-moment.css'
})
export class NewMoment {
  btnText = "Compartilhar!";

  constructor(
    private momentService: MomentService, 
    private messagesService: MessagesService, 
    private router: Router
  ){}

  async createHandler(moment: MomentInterface)
  {
    const formData = new FormData();

    formData.append('title', moment.title);
    formData.append('description', moment.description);

    if (moment.image) {
      formData.append('image', moment.image);
    }

    await this.momentService.createMoment(formData).subscribe();

    this.messagesService.add("Momento adicionado com sucesso!");

    this.router.navigate(['/']);
  }
}
