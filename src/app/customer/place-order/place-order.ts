import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, RouterOutlet } from '@angular/router';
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

@Component({
  selector: 'app-place-order',
  imports: [MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatMenuModule,
    MatBadgeModule,
    MatFormFieldModule,
    MatCardModule,
    MatDividerModule,
    ReactiveFormsModule],
  templateUrl: './place-order.html',
  styleUrl: './place-order.css',
})
export class PlaceOrder {

  orderForm : FormGroup;
 constructor(
    private userStorage: UserStorage,
    private router: Router,
    private customerService: Customer,
    private fb: FormBuilder,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
  ) {
    this.orderForm = this.fb.group({
      address: [null, [Validators.required]],
      orderDescription: [null, [Validators.required]],
    })
  }

  placeOrder(){
    let payload = {
      'address':this.orderForm.get(['address'])!.value,
      'orderDescription':this.orderForm.get(['orderDescription'])!.value,
    }
    this.customerService.placeOrder(payload).subscribe({
       next: (res: any) => {
           if(res.id != null){
             this.snackBar.open('Order Placed Successfully', 'Close', {
          duration: 2000
          });
            //  this.router.navigate(['/customer']);
            this.closeButton();
           }
      },
      error:(error:any) => {
        this.snackBar.open('Something went wrong', 'Close', {
        duration: 2000
       });
      }
    
    })
  }

  closeButton(){

  }
}
