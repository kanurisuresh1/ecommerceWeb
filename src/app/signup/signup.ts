import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatCard, MatCardContent, MatCardHeader, MatCardTitle } from '@angular/material/card';
import { MatError, MatFormField, MatFormFieldModule, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatIcon } from '@angular/material/icon';
import { MatInput, MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth/auth';

@Component({
  selector: 'app-signup',
  imports: [MatCard, MatFormFieldModule, MatButton, MatCardContent, MatCardHeader, MatCardTitle, MatLabel, MatIconButton, MatSuffix, MatIcon,
    ReactiveFormsModule,RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {
hidePassword = true;
hideConfirmPassword = true;
signupForm: FormGroup;

// signupForm : FormGroup = new FormGroup({
//     name: new FormGroup(''),
//     email: new FormGroup(''),
//     password: new FormGroup(''),
//     confirmPassword: new FormGroup('')
    
//   });

constructor(
  private snackBar: MatSnackBar,
  private authService: AuthService,
  private router: Router,
  private fb: FormBuilder,
) {
    this.signupForm = this.fb.group({
    name: [''],
    email: [''],
    password: [''],
    confirmPassword: [''],
  });
}

ngOnInit() {
}

togglePasswordVisibility() {
  this.hidePassword = !this.hidePassword;   
}

toggleConfirmPasswordVisibility() {
  this.hideConfirmPassword = !this.hideConfirmPassword; 
}

onSubmit() {
  const password = this.signupForm.get('password')?.value;
  const confirmPassword = this.signupForm.get('confirmPassword')?.value;

  if(password !== confirmPassword) {
    this.snackBar.open('Passwords do not match', 'Close', {
      duration: 3000,
    });
    return;
  } 

  this.authService.register(this.signupForm.value).subscribe({
    next: (response:any) => {
      this.snackBar.open('Signup successful!', 'Close', {
        duration: 3000,
      });
      this.router.navigate(['/login']);
    },
    error: (error: any) => {
      this.snackBar.open('Signup failed', 'Close', {
        duration: 3000,
      });
    }
  });

}

}
