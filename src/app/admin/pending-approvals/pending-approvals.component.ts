import { Component, OnInit } from '@angular/core';
import { UserService, User } from '../../services/user.service';

@Component({
  selector: 'app-pending-approvals',
  templateUrl: './pending-approvals.component.html',
  styleUrls: ['./pending-approvals.component.css']
})
export class PendingApprovalsComponent implements OnInit {
  pendingUsers: User[] = [];
  displayedColumns: string[] = ['id', 'username', 'email', 'role', 'actions'];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadPendingUsers();
  }

  loadPendingUsers(): void {
    this.userService.getPendingApprovals().subscribe({
      next: (users) => this.pendingUsers = users,
      error: (err) => console.error('Failed to load pending approvals', err)
    });
  }

  approveUser(userId: number): void {
    this.userService.approveUser(userId).subscribe({
      next: () => this.loadPendingUsers(),
      error: (err) => console.error('Failed to approve user', err)
    });
  }

  rejectUser(userId: number): void {
    this.userService.rejectUser(userId).subscribe({
      next: () => this.loadPendingUsers(),
      error: (err) => console.error('Failed to reject user', err)
    });
  }
}
