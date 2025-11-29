import { Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { environment } from '../../enviroments/enviroment';
@Injectable({
  providedIn: 'root'
})
export class UrlShortenerService {

  constructor(private http: HttpClient) {}

  shorten(url: string) {
    return this.http.post(environment.apiShorten, { url });
  }
}

