import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { MomentInterface } from '../../../MomentInterface';
import { MomentService } from '../../../services/moment-service';
import { MomentForm } from "../../moment-form/moment-form";
import { MessagesService } from '../../../services/messages-service';

@Component({
  selector: 'app-edit-moment',
  imports: [MomentForm],
  templateUrl: './edit-moment.html',
  styleUrl: './edit-moment.css'
})
export class EditMoment {
  moment!: MomentInterface;
  btnText: string = 'Editar';

  constructor(private momentService: MomentService, private route: ActivatedRoute, private messagesService: MessagesService, private router: Router){}

  ngOnInit(): void
  {
    const id = Number(this.route.snapshot.paramMap.get("id"));

    this.momentService.getMoment(id).subscribe((item) => {
      this.moment = item.data;
    })
  }

  async editHandler(momentData: MomentInterface)
  {
    const id = this.moment.id;
    const formData = new FormData();

    formData.append('title', momentData.title);
    formData.append('description', momentData.description);

    if (momentData.image) {
      formData.append('image', momentData.image);
    }

    await this.momentService.updateMoment(id!, formData).subscribe(()=>{
      this.messagesService.add(`Moment ${id} foi atualizado com sucesso!`);
      this.router.navigate(['/']);
    });

  }
}
