import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { UserStorage } from '../storage/user-storage';

const BASIC_API_URL = 'http://localhost:8080/api/';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private http: HttpClient,
    private userStorage: UserStorage) {}

  register(signupRequest: any){
    return this.http.post(`${BASIC_API_URL}sign-up`, signupRequest);
  }

  login(username: any, password: any) {
    const headers = new HttpHeaders().set('Content-Type', 'application/json');
    const body = {  
      "username": username,
     "password": password
     };
     return this.http.post(BASIC_API_URL + 'authenticate', body, { headers, observe: 'response' }).pipe(
      map((response: any) => {
        const token = response.headers.get('authorization').substring(7);
        const user = response.body;
        if (token && user) {
          // Store the token and user details as needed
          this.userStorage.saveToken(token);
          this.userStorage.saveUser(user);
          return true;
        }
        return false;
      })
     );
  }

  logout(){
    return this.http.post(`${BASIC_API_URL}/logout`, {});
  }
}

export class Auth {
  
}
