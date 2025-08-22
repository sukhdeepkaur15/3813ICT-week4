import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';  // for two-way binding in profile form

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  currentUser: any = null;

  constructor(private router: Router) {}

  ngOnInit(): void {
    const user = localStorage.getItem('currentUser');
    if (user) {
      this.currentUser = JSON.parse(user);
    } else {
      this.router.navigate(['/login']); // redirect if no user is logged in
    }
  }

  saveProfile() {
    if(this.currentUser) {
      localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
      alert('Profile saved successfully!');
    }
  }

  logout() {
    localStorage.removeItem('currentUser'); // clear user from local storage
    this.router.navigate(['/login']);
  }
}

