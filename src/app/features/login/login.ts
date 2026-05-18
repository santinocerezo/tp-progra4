import { Component, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ModalComponent } from '../../shared/components/modal/modal';

// Pantalla de Login (Sprint #1).
//
// El PDF pide el componente con navegación libre y formulario visible. La
// lógica real (AuthService.login → Supabase) se implementa en Sprint #2; por
// ahora el submit válido muestra un modal informativo.
//
// Reactive Forms: definimos la estructura del form con FormBuilder. Es
// imperativo (la fuente de verdad está en TS, no en el HTML), por lo que se
// presta a testing y a validaciones complejas mejor que ngModel.
@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, RouterLink, ModalComponent],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class LoginComponent {
  private readonly fb = new FormBuilder();

  // FormGroup tipado. nonNullable: true hace que value y getRawValue() nunca
  // devuelvan null (sin él, el tipo sería string | null por defecto).
  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  // Signal que controla la visibilidad del modal post-submit.
  readonly modalVisible = signal(false);
  readonly verPassword = signal(false);

  // Getters de conveniencia para el template — más cortos que form.controls.X
  get email() { return this.form.controls.email; }
  get password() { return this.form.controls.password; }

  onSubmit(): void {
    if (this.form.invalid) {
      // markAllAsTouched fuerza el render de los mensajes de error aunque el
      // usuario no haya tocado los campos.
      this.form.markAllAsTouched();
      return;
    }
    // Sprint #1: no hay backend conectado. En Sprint #2:
    //   this.auth.login(this.form.value.email, this.form.value.password)
    //     .then(() => this.router.navigate(['/home']))
    //     .catch(err => this.error.set(err.message));
    this.modalVisible.set(true);
  }

  togglePassword(): void {
    this.verPassword.update(v => !v);
  }
}
