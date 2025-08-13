import { Component, OnInit } from '@angular/core';
import { UserService, User } from '../../services/user.service';

@Component({
  selector: 'app-manage-users',
  templateUrl: './manage-users.component.html',
  styleUrls: ['./manage-users.component.css']
})
export class ManageUsersComponent implements OnInit {
  users: User[] = [];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (data: User[]) => {
        if (Array.isArray(data)) {
          this.users = data;
        } else {
          console.error('Unexpected response format', data);
          this.users = [];
        }
      },
      error: (err: any) => {
        console.error('Error loading users', err);
        this.users = [];
      }
    });
  }

  addDummyUser(): void {
    const newUser: User = {
      username: 'Test User',
      email: 'test@example.com',
      password: 'password123',
      role: 'LEARNER',
      status: 'ACTIVE'
    };

    this.userService.addUser(newUser).subscribe({
      next: () => this.loadUsers(),
      error: (err: any) => console.error('Failed to add user', err)
    });
  }

  updateFirstUser(): void {
    if (!this.users.length || !this.users[0].id) return;

    const updatedUser: User = {
      ...this.users[0],
      username: 'Updated User'
    };

    this.userService.updateUser(this.users[0].id, updatedUser).subscribe({
      next: () => this.loadUsers(),
      error: (err: any) => console.error('Failed to update user', err)
    });
  }

  deleteFirstUser(): void {
    if (!this.users.length || !this.users[0].id) return;

    this.userService.deleteUser(this.users[0].id).subscribe({
      next: () => this.loadUsers(),
      error: (err: any) => console.error('Failed to delete user', err)
    });
  }
}
