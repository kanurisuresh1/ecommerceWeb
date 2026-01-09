import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { UserStorage } from '../../services/storage/user-storage';
import { Admin } from '../service/admin';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-coupons',
  imports: [CommonModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatMenuModule,
    MatBadgeModule,
    MatFormFieldModule,
    MatCardModule,
    MatDividerModule,
    MatTableModule],
  templateUrl: './coupons.html',
  styleUrl: './coupons.css',
})
export class Coupons implements OnInit {
   coupons : any[]=[];
   displayedColumns: string[] = ['id', 'name', 'discount', 'code', 'expirationDate'];
   
   constructor(
    private adminService: Admin,
  ) {
     
  }

 ngOnInit(): void {
  this.getAllCoupon();
 }

   getAllCoupon(){
    this.coupons = [];
    this.adminService.getCoupon().subscribe({
      next: (res: any) => {
        this.coupons = res;
      },
      error: (error: any) => {
        console.error('Error loading products:', error);
      }
    });
  }
}
