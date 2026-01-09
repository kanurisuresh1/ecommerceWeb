import { HttpClient, HttpHandler, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserStorage } from '../../services/storage/user-storage';
import { Observable } from 'rxjs';

const BASIC_API_URL = `http://localhost:8080/api/`;

@Injectable({
  providedIn: 'root'
})
export class Admin {
  
  constructor(private http: HttpClient,
    private userStorage: UserStorage
  ) {}

  addCategory(categoryDto: any):Observable <any> {
    return this.http.post(BASIC_API_URL + `admin/category`, categoryDto,{
      headers:this.createAuthorizationHeader(),
    })
  }

  getAllCategories():Observable <any> {
    return this.http.get(BASIC_API_URL + `admin/categories`,{
      headers:this.createAuthorizationHeader(),
    })
  }

  addProduct(productDto: any):Observable <any> {
    // For FormData, don't set Content-Type - let browser set it with boundary
    const headers = this.createAuthorizationHeader();
    return this.http.post(BASIC_API_URL + `admin/add-product`, productDto,{
      headers: headers
    })
  }

  getAllProducts():Observable <any> {
    return this.http.get(BASIC_API_URL + `admin/get-product`,{
      headers:this.createAuthorizationHeader(),
    })
  }

  getAllProductsByName(name:any):Observable <any> {
    return this.http.get(BASIC_API_URL + `admin/search/${name}`,{
      headers:this.createAuthorizationHeader(),
    })
  }

  deleteProduct(productId: any):Observable <any> {
    // For FormData, don't set Content-Type - let browser set it with boundary
    const headers = this.createAuthorizationHeader();
    return this.http.delete(BASIC_API_URL + `admin/delete-product/${productId}`,{
      headers: headers
    })
  }

  addCoupon(couponDto: any):Observable <any> {
    // For FormData, don't set Content-Type - let browser set it with boundary
    const headers = this.createAuthorizationHeader();
    return this.http.post(BASIC_API_URL + `admin/coupon/add-coupon`, couponDto,{
      headers: headers
    })
  }

  getCoupon():Observable <any> {
    // For FormData, don't set Content-Type - let browser set it with boundary
    const headers = this.createAuthorizationHeader();
    return this.http.get(BASIC_API_URL + `admin/coupon/get-coupon`,{
      headers: headers
    })
  }

  getPlacedOrdes():Observable <any> {
    // For FormData, don't set Content-Type - let browser set it with boundary
    const headers = this.createAuthorizationHeader();
    return this.http.get(BASIC_API_URL + `admin/placedOrders`,{
      headers: headers
    })
  }

  private createAuthorizationHeader():HttpHeaders {
    return new HttpHeaders().set(
      "Authorization","Bearer " + this.userStorage.getToken()
    )
 }
}
