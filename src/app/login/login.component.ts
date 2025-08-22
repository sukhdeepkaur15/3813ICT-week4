import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';

  constructor(private router: Router, private http: HttpClient) {}

  login() {
    this.http.post<any>('http://localhost:3000/api/auth', { email: this.email, password: this.password })
      .subscribe(res => {
        if(res.valid) {
          localStorage.setItem('currentUser', JSON.stringify(res));
          this.router.navigate(['/profile']);
        } else {
          alert('Invalid credentials');
        }
      });
  }
}



