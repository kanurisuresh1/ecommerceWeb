import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

const TOKEN = "ecom-token";
const USER = "ecom-user";

@Injectable({
  providedIn: 'root'
})
export class UserStorage {
  constructor(
      private router: Router,
  ) { }

  public saveToken(token: string): void {
    localStorage.removeItem(TOKEN);
    localStorage.setItem(TOKEN, token);
  }

  public saveUser(user: string): void {
    localStorage.removeItem(USER);
    localStorage.setItem(USER, JSON.stringify(user));
  }

  public getToken(): any {
    return localStorage.getItem(TOKEN);
  }

  public getUser(): any {
    return JSON.parse(localStorage.getItem(USER) || '{}');
  }

  public getUserId(): any {
    const user = this.getUser();
      if (user == null) {
        return '';
      }
      return user.userId;
  }

  public getUserRole(): any {
    const user = this.getUser();
      if (user == null) {
        return '';
      }
      return user.role;
  }

  public isAdminLoggedIn() {
    if (this.getToken === null) {
      return false;
     }
     const role : string = this.getUserRole();
      return role == 'ADMIN';
  }

    public isCustomerLoggedIn(): boolean {
    if (this.getToken === null) {
      return false;
     }
     const role : string = this.getUserRole();
      return role == 'CUSTOMER';
  }

  public signOut(): void {
    localStorage.removeItem(TOKEN);
    localStorage.removeItem(USER);
    localStorage.clear();
     this.router.navigate(['/login']);
  }

}