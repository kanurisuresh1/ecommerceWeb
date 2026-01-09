import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router } from '@angular/router';
import { Admin } from '../service/admin';

@Component({
  selector: 'app-post-product',
  imports: [MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatMenuModule,
    MatBadgeModule,
    MatFormFieldModule,
    MatSelectModule,
    ReactiveFormsModule],
  templateUrl: './post-product.html',
  styleUrl: './post-product.css',
})

export class PostProduct {
productForm: FormGroup;
categories:any[] = [];
selectedFile: File | null = null;
selectedFileName: string | null = null;
imagePreview: string | ArrayBuffer | null = null;

constructor(
  private fb: FormBuilder,
  private snackBar: MatSnackBar,
  private router: Router,
  private adminService: Admin
){
  this.productForm = this.fb.group({
    productName: ['', [Validators.required]],
    productPrice: ['', [Validators.required]],
    productDescription: ['', [Validators.required]],
    categoryId: ['', [Validators.required]],
  });

this.getAllCategories();
}

onFileSelected($event: any) {
 const file = $event?.target?.files?.[0];
 if (file) {
   this.selectedFile = file;
   this.selectedFileName = file.name;
   this.previewImage();
 }
}

previewImage() {
 if (this.selectedFile) {
   const reader = new FileReader();
   reader.onload = () => {
     this.imagePreview = reader.result;
   };
   reader.readAsDataURL(this.selectedFile);
 }
}

getAllCategories() {
    this.adminService.getAllCategories().subscribe({
    next: (response:any) => {   
      this.categories = response;
    },
    error: (error:any) => {
      this.snackBar.open('Failed to load categories', 'Close', {
        duration: 3000
      });
    }
  });
}

addProduct() {
  if(this.productForm.valid && this.selectedFile){
    const formData = new FormData();
    const productName = (this.productForm.get('productName')?.value || '').toString().trim();
    const productPrice = this.productForm.get('productPrice')?.value;
    const productDescription = (this.productForm.get('productDescription')?.value || '').toString().trim();
    const categoryId = this.productForm.get('categoryId')?.value;

    // Validate that all required fields have values
    if (!productName || productPrice === null || productPrice === undefined || productPrice === '' || 
        !productDescription || categoryId === null || categoryId === undefined || categoryId === '') {
      this.snackBar.open('Please fill all required fields', 'Close', {
        duration: 3000
      });
      return;
    }

    formData.append('img', this.selectedFile);
    formData.append('name', productName);
    formData.append('price', productPrice.toString());
    formData.append('description', productDescription);
    formData.append('categoryId', categoryId.toString());

    this.adminService.addProduct(formData).subscribe({
      next: (response:any) => {
        if(response.id != null){  
        this.snackBar.open('Product added successfully', 'Close', {});
        this.router.navigate(['/admin']);
        this.productForm.reset();
       } else {
          this.snackBar.open('Failed to add product', 'Close', {
            duration: 3000
          });
        }
      },
      error: (error:any) => {
         this.snackBar.open('Failed to add product', 'Close', {
          duration: 3000
        });
      } 
    });

  } else{
    if (!this.selectedFile) {
      this.snackBar.open('Please select an image', 'Close', {
        duration: 3000
      });
    }
    for(const i in this.productForm.controls){
     this.productForm.controls[i].markAsTouched();
     this.productForm.controls[i].updateValueAndValidity();
  }
}}

}
