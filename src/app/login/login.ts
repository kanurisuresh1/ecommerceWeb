import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { Router,RouterLink } from "@angular/router";
import { AuthService } from '../services/auth/auth';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UserStorage } from '../services/storage/user-storage';

@Component({
  selector: 'app-login',
  imports: [MatCard, MatFormField, MatButton, MatLabel,
    ReactiveFormsModule,RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  
// loginForm : FormGroup = new FormGroup({
//     email: new FormGroup(''),
//     password: new FormGroup(''),
//   });

loginForm: FormGroup;

constructor(
  private fb: FormBuilder,
  private snackBar: MatSnackBar,
  private authService: AuthService,
  private router: Router,
  private userStorage: UserStorage
) {
  this.loginForm = this.fb.group({
    email: [''],
    password: [''],
  });
}


onSubmit() {
   const email =  this.loginForm.value.email;
   const password = this.loginForm.value.password;
  this.authService.login(email, password ).subscribe({
    next: (response:any) => {
      if (this.userStorage.isAdminLoggedIn()) {
        this.router.navigate(['/admin']);
      } else if (this.userStorage.isCustomerLoggedIn()) {
        this.router.navigate(['/customer']);
      }
    },
    error: (error:any) => {
      this.snackBar.open('Login failed', 'Close', {
        duration: 3000
      });
    }
  });
}

}
