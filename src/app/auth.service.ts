import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  currentUser: any = null;

  users = [
    { email: 'alice@gmail.com', password: 'pass123', name: 'Alice Smith', image: 'https://i.pravatar.cc/150?img=1' },
    { email: 'bob@gmail.com',   password: 'pass123', name: 'Bob Nguyen',  image: 'https://i.pravatar.cc/150?img=2' },
    { email: 'carol@gmail.com', password: 'pass123',  name: 'Carol Patel', image: 'https://i.pravatar.cc/150?img=3' }
  ];

  login(email: string, password: string) {
    const u = this.users.find(user => user.email === email && user.password === password);
    if (u) {
      this.currentUser = u;
      return true;
    }
    return false;
  }

  logout() {
    this.currentUser = null;
  }
}
