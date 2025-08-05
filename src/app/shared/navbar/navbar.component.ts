import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog'; // ✅ Import MatDialog
import { LoginModalComponent } from '../../auth/login-modal/login-modal.component'; // ✅ Import LoginModalComponent

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isLoggedIn = false;
  user: any;

  constructor(
    private authService: AuthService, 
    private router: Router, 
    public dialog: MatDialog // ✅ Inject MatDialog
  ) { }

  ngOnInit(): void {
    this.authService.isLoggedIn$.subscribe(loggedIn => {
      this.isLoggedIn = loggedIn;
      if (loggedIn) {
        this.user = this.authService.getCurrentUser();
      }
    });
  }

  openLoginDialog(): void { // ✅ New method to open the dialog
    const dialogRef = this.dialog.open(LoginModalComponent, {
      width: '450px',
      panelClass: 'login-dialog' // ✅ A custom class for styling
    });

    dialogRef.afterClosed().subscribe(result => {
      // You can handle actions after the modal is closed here if needed
      if (result) {
        // e.g. Check if the user logged in successfully
      }
    });
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}