import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { FormGroup, FormControl, FormGroupDirective, Validators, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { faTimes, faEdit } from '@fortawesome/free-solid-svg-icons';

import { MomentService } from '../../../services/moment-service';
import { MomentInterface } from '../../../MomentInterface';
import { MessagesService } from '../../../services/messages-service';
import { CommentService } from '../../../services/comment-service';

import { Comment } from '../../../Comment';

import { environment } from '../../../../environments/environment';

import { FaIconComponent } from "@fortawesome/angular-fontawesome";

@Component({
  selector: 'app-moment',
  imports: [FaIconComponent, RouterLink, ReactiveFormsModule],
  templateUrl: './moment.html',
  styleUrl: './moment.css'
})
export class Moment {
  moment?: MomentInterface;
  baseApiUrl = environment.baseApiUrl;

  faTimes = faTimes;
  faEdit = faEdit;

  commentForm!: FormGroup;

  constructor(
    private MomentService: MomentService, 
    private route: ActivatedRoute, 
    private router: Router, 
    private messagesService: MessagesService,
    private commentService: CommentService
  ){}

  ngOnInit(): void
  {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.MomentService.getMoment(id).subscribe(item => (this.moment = item.data));

    this.commentForm = new FormGroup({
      text: new FormControl('', [Validators.required]),
      username: new FormControl('', [Validators.required])
    });
  }

  get text()
  {
    return this.commentForm.get('text')!;
  }

  get username()
  {
    return this.commentForm.get('username')!;
  }

  async removeMoment(id: number)
  {
    if(id){
      await this.MomentService.deleteMoment(id).subscribe();
      this.messagesService.add('Momento excluído com sucesso!');
    }
    this.router.navigate(['/']);
  }

  async onSubmit(formDirective: FormGroupDirective)
  {
    if (this.commentForm.invalid) {
      return;
    }

    const data: Comment = this.commentForm.value;

    data.momentId = Number(this.moment!.id);

    await this.commentService.createComment(data).subscribe((comment) => this.moment!.comments!.push(comment.data));

    this.messagesService.add('Comentário adicionado!');

    //reseta o form
    this.commentForm.reset();
    formDirective.resetForm();
  }

}
