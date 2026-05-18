import { Component } from '@angular/core';

// Footer con datos del alumno y link al repo.
// `anioActual` se calcula en construcción del componente; no hace falta signal.
@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class FooterComponent {
  readonly anioActual = new Date().getFullYear();
  readonly repoUrl = 'https://github.com/santinocerezo/tp-progra4';
}
