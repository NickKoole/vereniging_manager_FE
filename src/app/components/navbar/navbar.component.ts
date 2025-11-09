import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/AuthService.service';

@Component({
  selector: 'app-navbar',
  imports: [ FormsModule, RouterLink, RouterLinkActive ],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  public email: string = '';
  public password: string = '';
  public authService = inject(AuthService);
  private router = inject(Router);

  public login() {
    this.authService.login(this.email, this.password).subscribe({
      next: (response) => {
        console.log('Login successful, token:', response.token);
        this.clearCredentialFields();
      },
      error: (err) => {
        console.error('Login failed', err);
        alert('Login failed: ' + (err.error?.message || 'Unknown error'));
        this.clearCredentialFields();
      }
    });
  }

  private clearCredentialFields(): void {
    this.email = '';
    this.password = '';
  }

  public hasRole(role: string): boolean {
    return this.authService.hasRole(role);
  }

  public isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  public logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
