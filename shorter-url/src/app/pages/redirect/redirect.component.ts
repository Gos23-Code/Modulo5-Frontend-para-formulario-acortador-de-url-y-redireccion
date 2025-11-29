import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RedirectService } from '../../services/redirect.service';

@Component({
  selector: 'app-redirect',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './redirect.component.html',
  styleUrls: ['./redirect.component.css']
})
export class RedirectComponent implements OnInit {

  message = "Redirigiendo...";
  loading = true;

  constructor(private redirectService: RedirectService) {}

  ngOnInit() {
    const code = window.location.pathname.replace('/', '').trim();

    this.redirectService.redirect(code).subscribe({
      next: (url: any) => window.location.href = url,
      error: () => {
        this.loading = false;
        this.message = "El enlace no existe.";
      }
    });
  }
}
