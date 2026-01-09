import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatButton } from '@angular/material/button';
import { MatCard } from '@angular/material/card';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { Admin } from '../service/admin';

@Component({
  selector: 'app-post-category',
  imports: [MatCard, MatFormField, MatButton, MatLabel,
    ReactiveFormsModule],
  templateUrl: './post-category.html',
  styleUrl: './post-category.css',
})

export class PostCategory {
categoryForm: FormGroup;

constructor(
  private fb: FormBuilder,
  private snackBar: MatSnackBar,
  private router: Router,
  private adminService: Admin
){
  this.categoryForm = this.fb.group({
    name: [''],
    description: [''],
  });
}

addCategory() {
   const categoryDto = {
    name: this.categoryForm.value.name,
    description: this.categoryForm.value.description,
   };

   if(this.categoryForm.valid){
     this.adminService.addCategory(categoryDto).subscribe({
      next: (response:any) => {
        if(response.id != null){
        this.snackBar.open('Category added successfully', 'Close', {});
        this.router.navigate(['/admin']);
        this.categoryForm.reset();
        } else {
          this.snackBar.open('Failed to add category', 'Close', {
            duration: 3000
          });
        }
      },
      error: (error:any) => {
        this.snackBar.open('Failed to add category', 'Close', {
          duration: 3000
        });
      }
     });
   }else{
    this.categoryForm.markAllAsTouched();
   }
  }

}
