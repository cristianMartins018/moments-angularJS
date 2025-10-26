import { Component , Input, Output, EventEmitter} from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";
import { MomentInterface } from '../../MomentInterface';

@Component({
  selector: 'app-moment-form',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './moment-form.html',
  styleUrl: './moment-form.css'
})
export class MomentForm {
  @Output() onSubmit = new EventEmitter<MomentInterface>();
  @Input() btnText!: string;
  @Input() momentData: MomentInterface | null = null;

  momentForm!: FormGroup

  ngOnInit(): void{
    this.momentForm = new FormGroup({
      id: new FormControl(this.momentData ? this.momentData.id : ''),
      title: new FormControl(this.momentData? this.momentData.title : '', [Validators.required]),
      description: new FormControl(this.momentData ? this.momentData.description : '', [Validators.required]),
      image: new FormControl('')
    });
  }

  get title(){
    return this.momentForm.get('title')!;
  }

  get description(){
    return this.momentForm.get('description')!;
  }

  onFileSelected(event: any)
  {
    const file: File =  event.target.files[0];
    this.momentForm.patchValue({image: file});
  }

  submit()
  {
    if (this.momentForm.invalid) {
      return;
    }
    console.log(this.momentForm.value);

    this.onSubmit.emit(this.momentForm.value);
  }
}
