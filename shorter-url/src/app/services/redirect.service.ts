import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../enviroments/enviroment";
@Injectable({
  providedIn: "root"
})
export class RedirectService {

  constructor(private http: HttpClient) {}

  redirect(code: string) {
    return this.http.get(`${environment.apiRedirect}/${code}`, {
      responseType: "text"
    });
  }
}
