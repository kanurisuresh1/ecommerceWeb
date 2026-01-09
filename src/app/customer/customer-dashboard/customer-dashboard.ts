import { Component } from '@angular/core';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { UserStorage } from '../../services/storage/user-storage';
import { FormGroup, FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { Admin } from '../../admin/service/admin';
import { Customer } from '../service/customer';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-customer-dashboard',
  imports: [
    MatToolbarModule,
    MatIconModule,
    MatButtonModule,
    MatInputModule,
    MatMenuModule,
    MatBadgeModule,
    MatFormFieldModule,
    RouterOutlet,
    MatCardModule,
    MatDividerModule,
    ReactiveFormsModule
  ],
  templateUrl: './customer-dashboard.html',
  styleUrl: './customer-dashboard.css',
})
export class CustomerDashboard {
  products: any[] =[];
  showDiv: boolean = true;
  searchProductForm : FormGroup;
  private routerSubscription?: Subscription;

  constructor(
    private userStorage: UserStorage,
    private router: Router,
    private customerService: Customer,
    private fb:FormBuilder,
    private snackBar: MatSnackBar,
  ) {
      this.searchProductForm = this.fb.group({
        title:[null,[Validators.required]],
      })
  }

 ngOnInit(): void {
      this.getAllProduct();
      // Subscribe to router events to refresh products when navigating back to /admin
      this.routerSubscription = this.router.events.pipe(
        filter(event => event instanceof NavigationEnd)
      ).subscribe((event: any) => {
        if (event.url === '/admin' || event.urlAfterRedirects === '/admin') {
          this.getAllProduct();
        }
      });
  }

  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  getAllProduct(){
    this.products = [];
    this.customerService.getAllProducts().subscribe({
      next: (res: any) => {
        if (res && Array.isArray(res)) {
          res.forEach((ele: any) => {
            // Try different possible field names for image data
            const imageData = ele.byteImg || ele.image || ele.img || ele.imageData || ele.byteImage;
            if (imageData) {
              // Check if it already has data:image prefix
              if (typeof imageData === 'string' && imageData.startsWith('data:image')) {
                ele.processedImg = imageData;
              } else {
                ele.processedImg = 'data:image/jpeg;base64,' + imageData;
              }
            } else {
              // Fallback if image data is missing
              ele.processedImg = null;
            }
            this.products.push(ele);
          });
        }
      },
      error: (error: any) => {
        console.error('Error loading products:', error);
      }
    });
  }

  submitForm(){
    this.products = [];
    const title = this.searchProductForm.get('title')!.value;
    this.customerService.getAllProductsByName(title).subscribe({
      next: (res: any) => {
        if (res && Array.isArray(res)) {
          res.forEach((ele: any) => {
            // Try different possible field names for image data
            const imageData = ele.byteImg || ele.image || ele.img || ele.imageData || ele.byteImage;
            if (imageData) {
              // Check if it already has data:image prefix
              if (typeof imageData === 'string' && imageData.startsWith('data:image')) {
                ele.processedImg = imageData;
              } else {
                ele.processedImg = 'data:image/jpeg;base64,' + imageData;
              }
            } else {
              // Fallback if image data is missing
              ele.processedImg = null;
            }
            this.products.push(ele);
          });
        }
      },
      error: (error: any) => {
        console.error('Error loading products:', error);
      }
    });
  }

  addToCart(id:any){
   this.customerService.addToCart(id).subscribe({
     next: (res: any) => {
      console.log(res.status)
       this.snackBar.open('Product added to cart successfully', 'Close', {});
     }
   
   })
  }

  navigateDashboard() {
  this.showDiv = true;
  this.router.navigate(['/customer']);
  }

  navigateCatr() {
  this.showDiv = false;
  this.router.navigate(['/customer/cart']);
  }

 navigateProduct() {
  this.showDiv = false;
  // this.router.navigate(['/admin/product']);
  }

  logout(){
     this.userStorage.signOut();
   }
}
