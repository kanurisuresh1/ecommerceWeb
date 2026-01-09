import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { UserStorage } from '../../services/storage/user-storage';
import { Customer } from '../service/customer';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { NgClass } from '@angular/common';
import { PlaceOrder } from '../place-order/place-order';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-cart',
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatMenuModule,
    MatBadgeModule,
    MatFormFieldModule,
    MatCardModule,
    MatDividerModule,
    ReactiveFormsModule,
    NgClass
],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
  cartItems: any[] = [];
  couponForm: FormGroup;
  order: any = {
    totalAmount: 0,
    amount: 0,
    couponName: null
  };

  constructor(
    private userStorage: UserStorage,
    private router: Router,
    private customerService: Customer,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
  ) {
    this.couponForm = this.fb.group({
      code: [null, [Validators.required]],
    })
  }

  ngOnInit(): void {
    this.getCart();
  }

  applyCoupn() {
    if (this.couponForm.valid) {
      let code = this.couponForm.get('code')!.value;
      this.customerService.applyCoupon(code).subscribe({
        next: (res: any) => {
          this.snackBar.open('Coupon Applied Successfully', 'Close', {
            duration: 3000
          });
          this.couponForm.reset();
          this.getCart();
        },
        error: (error: any) => {
          this.snackBar.open('Coupon Apply Failed', 'Close', {
            duration: 3000
          });
        }
      })
    }
  }

  getCart() {
    this.cartItems = [];
    this.customerService.getCartByUserId().subscribe({
      next: (res: any) => {
        // res should contain cartItems array and order details (totalAmount, amount, couponName)
        if (res && res.cartItems) {
          res.cartItems.forEach((ele: any) => {
            ele.processedImg = 'data:image/jpeg;base64,' + ele.returnedImg;
            this.cartItems.push(ele);
          });
        }
        // Set order details from response
        this.order = {
          totalAmount: res?.totalAmount || 0,
          amount: res?.amount || 0,
          couponName: res?.couponName || null
        };
      },
      error: (error: any) => {
        console.error('Error loading cart:', error);
        this.snackBar.open('Failed to load cart', 'Close', {
          duration: 3000
        });
      }
    })
  }

  increaseQuantity(productId: any) {
    this.customerService.increaseProductQuantity(productId).subscribe({
      next: (res: any) => {
           this.snackBar.open('Quantity Increased updated', 'Close', {
        duration: 2000
       });
       this.getCart();
      },
      error: (error: any) => {
          this.snackBar.open('Quantity Increased updated Failed', 'Close', {
            duration: 3000
          });
        }
    })
  }

  decreaseQuantity(productId: any) {
      this.customerService.decreaseProductQuantity(productId).subscribe({
      next: (res: any) => {
           this.snackBar.open('Quantity Decreased updated', 'Close', {
        duration: 2000
       });
       this.getCart();
      },
      error: (error: any) => {
          this.snackBar.open('Quantity Decreased updated Failed', 'Close', {
            duration: 3000
          });
        }
    })
  }

  placeOrder() {
    this.dialog.open(PlaceOrder, {

    })
  }
}
