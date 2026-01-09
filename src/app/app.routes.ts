import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Signup } from './signup/signup';
import { AdminDashboard } from './admin/admin-dashboard/admin-dashboard';
import { CustomerDashboard } from './customer/customer-dashboard/customer-dashboard';
import { PostCategory } from './admin/post-category/post-category';
import { PostProduct } from './admin/post-product/post-product';
import { Cart } from './customer/cart/cart';
import { Coupons } from './admin/coupons/coupons';
import { PostCoupon } from './admin/post-coupon/post-coupon';
import { Orders } from './admin/orders/orders';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full'
    },{  
      path: 'login',
      component:Login
    },{  
      path: 'signup',
      component:Signup
    },    {
        path:'admin',
        component: AdminDashboard,
        // below are child routes of admin feature 
        children:[
            // {
            //     path: '',
            //     redirectTo: 'category',
            //     pathMatch: 'full'
            // },
            {
                path: 'category',
                component: PostCategory
            },{
                path: 'product',
                component: PostProduct
            },{
                path: 'coupons',
                component: Coupons
            },{
                path: 'add-coupon',
                component: PostCoupon
            },{
                path:'orders',
                component:Orders
            }
        ]
    },{
        path:'customer',
       component: CustomerDashboard,
        // component:AdminDashboard,
        // below are child routes of customer feature 
        children:[
               {
                path: 'cart',
                component: Cart
               },  
            //  {
            //     path: 'details',
            //     component: SignupDetails
            // },   {
            //     path: 'details',
            //     component: SignupDetails
            // },
        ]
    }
];
