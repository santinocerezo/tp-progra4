import { Component, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ModalComponent } from '../../shared/components/modal/modal';

// Validador cross-field: chequea que `password` y `passwordConfirm` coincidan.
// Se aplica al FormGroup entero (no a un control individual) porque necesita
// leer los dos campos al mismo tiempo.
function passwordsIguales(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirm = control.get('passwordConfirm')?.value;
  return password && confirm && password !== confirm ? { passwordsDistintas: true } : null;
}

// Pantalla de Registro (Sprint #1).
// Campos pedidos por el PDF: correo, nombre, apellido, edad, contraseña.
// En Sprint #2: this.auth.register(...) crea la cuenta en Supabase y guarda el
// perfil en la tabla `usuarios` (sin la contraseña).
@Component({
  selector: 'app-registro',
  imports: [ReactiveFormsModule, RouterLink, ModalComponent],
  templateUrl: './registro.html',
  styleUrl: './registro.scss',
})
export class RegistroComponent {
  private readonly fb = new FormBuilder();

  readonly form = this.fb.nonNullable.group(
    {
      correo: ['', [Validators.required, Validators.email]],
      nombre: ['', [Validators.required, Validators.minLength(2)]],
      apellido: ['', [Validators.required, Validators.minLength(2)]],
      edad: [null as number | null, [Validators.required, Validators.min(13), Validators.max(120)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      passwordConfirm: ['', [Validators.required]],
    },
    { validators: passwordsIguales },
  );

  readonly modalVisible = signal(false);

  get correo()          { return this.form.controls.correo; }
  get nombre()          { return this.form.controls.nombre; }
  get apellido()        { return this.form.controls.apellido; }
  get edad()            { return this.form.controls.edad; }
  get password()        { return this.form.controls.password; }
  get passwordConfirm() { return this.form.controls.passwordConfirm; }

  // El error de passwordsDistintas vive en el FormGroup, no en el control hijo.
  // Devolverlo desde un getter limpia el template.
  get passwordsNoCoinciden(): boolean {
    return this.form.hasError('passwordsDistintas') && this.passwordConfirm.touched;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // Sprint #1: solo abrimos el modal informativo.
    this.modalVisible.set(true);
  }
}
