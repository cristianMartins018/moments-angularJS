import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Header } from "./components/header/header";
import { Footer } from "./components/footer/footer";
import { Messages } from "./components/messages/messages";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HttpClientModule, FormsModule, ReactiveFormsModule, Header, Footer, Messages],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('moments');
}
