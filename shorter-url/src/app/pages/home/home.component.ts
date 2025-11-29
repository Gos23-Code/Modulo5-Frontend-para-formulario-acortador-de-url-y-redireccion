import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UrlShortenerService } from '../../services/url-shortener.service';
import { environment } from '../../../enviroments/enviroment';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  longUrl = "";
  shortUrl = "";
  error = "";
  loading = false;

  constructor(private urlShortener: UrlShortenerService) {}

  shortenUrl() {
    this.error = "";
    this.shortUrl = "";
    this.loading = true;

    this.urlShortener.shorten(this.longUrl).subscribe({
      next: (res: any) => {
        // ✅ Construir la URL corta con el código dinámico
        if (res.code) {
          this.shortUrl = `${environment.apiRedirect}/${res.code}`;
        } else {
          // Fallback por si el response tiene otro formato
          this.shortUrl = res.shortUrl ?? res.url ?? JSON.stringify(res);
        }
        this.loading = false;
      },
      error: () => {
        this.error = "Error al acortar la URL.";
        this.loading = false;
      }
    });
  }
}
