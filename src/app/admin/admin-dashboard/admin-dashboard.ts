import { Component, OnInit, OnDestroy } from '@angular/core';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatToolbarModule } from '@angular/material/toolbar';
import { UserStorage } from '../../services/storage/user-storage';
import { Router, RouterLink, RouterOutlet, NavigationEnd } from '@angular/router';
import { Admin } from '../service/admin';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { filter, Subscription } from 'rxjs';

@Component({
  selector: 'app-admin-dashboard',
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
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css',
})
export class AdminDashboard implements OnInit, OnDestroy {

  products: any[] =[];
  showDiv: boolean = true;
  searchProductForm : FormGroup;
  private routerSubscription?: Subscription;

  constructor(
    private userStorage: UserStorage,
    private router: Router,
    private adminService: Admin,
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
    this.adminService.getAllProducts().subscribe({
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
    this.adminService.getAllProductsByName(title).subscribe({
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

  deleteProduct(productId:any){
    this.adminService.deleteProduct(productId).subscribe({
      next: (res: any) => {
        // Check if delete was successful (adjust condition based on your API response)
        if(res.body == null || res.status === 200 || res.status === 204){
          this.snackBar.open('Product Delete successfully', 'Close', {
            duration: 3000
          });
          this.getAllProduct();
        } else {
          this.snackBar.open('Product Delete Failed', 'Close', {
            duration: 3000
          });
        }
      },
      error: (error: any) => {
        this.snackBar.open('Product Delete Failed', 'Close', {
          duration: 3000
        });
        // Still refresh the list in case the delete actually succeeded
        this.getAllProduct();
      }
    })
  }

  navigateDashboard() {
  this.showDiv = true;
  this.router.navigate(['/admin']);
  }

  navigateCategory() {
  this.showDiv = false;
  this.router.navigate(['/admin/category']);
  }

 navigateProduct() {
  this.showDiv = false;
  this.router.navigate(['/admin/product']);
  }

  navigateCoupon() {
  this.showDiv = false;
  this.router.navigate(['/admin/add-coupon']);
  }

  navigateCouponList() {
  this.showDiv = false;
  this.router.navigate(['/admin/coupons']);
  }

  navigateOrders() {
  this.showDiv = false;
  this.router.navigate(['/admin/orders']);
  }


  logout(){
     this.userStorage.signOut();
   }
}
