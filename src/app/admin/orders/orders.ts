import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { UserStorage } from '../../services/storage/user-storage';
import { Admin } from '../service/admin';
import { CommonModule } from '@angular/common';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatTableModule } from '@angular/material/table';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-orders',
  imports: [
    CommonModule,
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatMenuModule,
    MatBadgeModule,
    MatFormFieldModule,
    MatCardModule,
    MatDividerModule,
    MatTableModule
  ],
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders {
  // orderForm : FormGroup;
  orders:any[]=[];
   displayedColumns: string[] = ['userName', 'amount', 'description', 'address','status','action'];
 constructor(
    private userStorage: UserStorage,
    private router: Router,
    private adminService: Admin,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
  ) {
    // this.orderForm = this.fb.group({
    //   address: [null, [Validators.required]],
    //   orderDescription: [null, [Validators.required]],
    // })
  }

   ngOnInit(): void {
    this.getPlacedOrders();
   }

  getPlacedOrders(){
    this.adminService.getPlacedOrdes().subscribe({
      next: (res: any) => {
        this.orders = res;
      },
      error: (error: any) => {
        console.error('Error loading products:', error);
      }
    })
  }

}
