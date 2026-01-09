import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router } from '@angular/router';
import { Admin } from '../service/admin';
import { MatDatepickerModule } from '@angular/material/datepicker';

@Component({
  selector: 'app-post-coupon',
  imports: [MatFormFieldModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatMenuModule,
    MatBadgeModule,
    MatSelectModule,
    ReactiveFormsModule,
    MatDatepickerModule
  ],
  templateUrl: './post-coupon.html',
  styleUrl: './post-coupon.css',
})
export class PostCoupon {
  couponForm: FormGroup;
  constructor(
  private fb: FormBuilder,
  private snackBar: MatSnackBar,
  private router: Router,
  private adminService: Admin
){
  this.couponForm = this.fb.group({
    couponName: ['', [Validators.required]],
    couponCode: ['', [Validators.required]],
    couponDiscount: ['', [Validators.required]],
    expirationDate: ['', [Validators.required]],
  });
}

addCoupon() {
  if(this.couponForm.valid){
    const couponName = (this.couponForm.get('couponName')?.value || '').toString().trim();
    const couponCode = this.couponForm.get('couponCode')?.value;
    const couponDiscount = (this.couponForm.get('couponDiscount')?.value || '').toString().trim();
    const expirationDate = this.couponForm.get('expirationDate')?.value;
    // Validate that all required fields have values
    if (!couponName || couponCode === null || couponCode === undefined || couponCode === '' || 
        !couponDiscount || expirationDate === null || expirationDate === undefined || expirationDate === '') {
      this.snackBar.open('Please fill all required fields', 'Close', {
        duration: 3000
      });
      return;
    }
    
    // Convert date to ISO format (YYYY-MM-DD)
    let formattedDate = '';
    if (expirationDate instanceof Date) {
      formattedDate = expirationDate.toISOString().split('T')[0]; // Gets YYYY-MM-DD format
    } else if (expirationDate) {
      // If it's already a string, try to format it
      const date = new Date(expirationDate);
      if (!isNaN(date.getTime())) {
        formattedDate = date.toISOString().split('T')[0];
      } else {
        formattedDate = expirationDate.toString();
      }
    }

    let payload = {
       'name': couponName,
       'code': couponCode.toString(),
       'discount': couponDiscount,
       'expirationDate': formattedDate
    }

    this.adminService.addCoupon(payload).subscribe({
      next: (response:any) => {
        if(response.id != null){  
        this.snackBar.open('Coupon added successfully', 'Close', {});
        this.router.navigate(['/admin']);
        this.couponForm.reset();
       } else {
          this.snackBar.open('Failed to add Coupon', 'Close', {
            duration: 3000
          });
        }
      },
      error: (error:any) => {
         this.snackBar.open('Failed to add Coupon', 'Close', {
          duration: 3000
        });
      } 
    });
  } else{
    for(const i in this.couponForm.controls){
     this.couponForm.controls[i].markAsTouched();
     this.couponForm.controls[i].updateValueAndValidity();
  }
}}

}
