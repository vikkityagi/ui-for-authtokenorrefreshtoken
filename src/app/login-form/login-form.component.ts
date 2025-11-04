import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login-form',
  templateUrl: './login-form.component.html',
  styleUrls: ['./login-form.component.css']
})
export class LoginFormComponent {

  user: any = null;
  isLoggedIn: boolean = false;
  displayedColumns: string[] = ['id', 'username', 'password', 'role'];

  constructor(private fb: FormBuilder, private authService: AuthService) { }

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  onSubmit() {
    if (this.loginForm.valid) {
      this.authService.login(
        this.loginForm.value.username!,
        this.loginForm.value.password!
      ).subscribe({
        next: (response: any) => {
          // ✅ Store tokens
          localStorage.setItem('accessToken', response.accessToken);
          localStorage.setItem('refreshToken', response.refreshToken);

          this.isLoggedIn = true;

          console.log("Tokens saved:", response);
          alert("Login successful!");
        },
        error: (error) => {
          alert("Login failed: " + error.error.message);
          this.isLoggedIn = false;
        }
      });
    } else {
      alert("Please fill in all required fields.");
    }
  }

  getUserProfile() {
    this.authService.getProfile().subscribe(
      (res) => {
        this.user = res;
        console.log("User Profile:", res);
      },
      (err) => {
        console.error(err);
        this.authService.refreshToken(localStorage.getItem('refreshToken') || '').subscribe(
          (res: any) => {
            localStorage.setItem('accessToken', res.accessToken);
            localStorage.setItem('refreshToken', res.refreshToken);
            console.log("Token refreshed:", res);

            // Retry fetching profile after refreshing token
            this.authService.getProfile().subscribe(
              (profile) => {
                this.user = profile;
                console.log("User Profile after token refresh:", profile);
              },
              (error) => {
                console.error("Failed to fetch profile after token refresh:", error);
                alert("Failed to fetch profile after token refresh");
              }
            );
          },
          (error) => {
            console.error("Token refresh failed:", error);
            alert("Session expired. Please log in again.");
            this.user = null;
          }
        );
        alert("Failed to fetch profile");
      }
    );
  }


}
