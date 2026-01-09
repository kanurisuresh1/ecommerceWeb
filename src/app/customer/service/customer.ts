import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UserStorage } from '../../services/storage/user-storage';
import { Observable } from 'rxjs';

const BASIC_API_URL = `http://localhost:8080/api/`;

@Injectable({
  providedIn: 'root'
})
export class Customer {
  
    constructor(private http: HttpClient,
    private userStorage: UserStorage
  ) {}
    getAllProducts():Observable <any> {
      return this.http.get(BASIC_API_URL + `customer/get-product`,{
        headers:this.createAuthorizationHeader(),
      })
    }
  
    getAllProductsByName(name:any):Observable <any> {
      return this.http.get(BASIC_API_URL + `customer/search/${name}`,{
        headers:this.createAuthorizationHeader(),
      })
    }
    
    addToCart(productId:any):Observable <any> {
      const cartDto = {
        productId : productId,
        userId : this.userStorage.getUserId()
      }
      return this.http.post(BASIC_API_URL + `customer/cart`,cartDto,{
        headers:this.createAuthorizationHeader(),
      })
    }

    increaseProductQuantity(productId:any):Observable <any> {
      const cartDto = {
        productId : productId,
        userId : this.userStorage.getUserId()
      }
      return this.http.post(BASIC_API_URL + `customer/addition`,cartDto,{
        headers:this.createAuthorizationHeader(),
      })
    }

    decreaseProductQuantity(productId:any):Observable <any> {
      const cartDto = {
        productId : productId,
        userId : this.userStorage.getUserId()
      }
      return this.http.post(BASIC_API_URL + `customer/deduction`,cartDto,{
        headers:this.createAuthorizationHeader(),
      })
    }

  getCartByUserId():Observable <any> {
      const userId = this.userStorage.getUserId();
      return this.http.get(BASIC_API_URL + `customer/get-cart/${userId}`,{
        headers:this.createAuthorizationHeader(),
      })
   }

  applyCoupon(code:any):Observable <any> {
      const userId = this.userStorage.getUserId();
      return this.http.get(BASIC_API_URL + `customer/apply-coupon/${userId}/${code}`,{
        headers:this.createAuthorizationHeader(),
      })
   }

  placeOrder(orderDto:any):Observable <any> {
       orderDto.userId = this.userStorage.getUserId();
      return this.http.post(BASIC_API_URL + `customer/placeOrder`,orderDto,{
        headers:this.createAuthorizationHeader(),
      })
   }

    private createAuthorizationHeader():HttpHeaders {
    return new HttpHeaders().set(
      "Authorization","Bearer " + this.userStorage.getToken()
    )
 }
}
