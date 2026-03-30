import { inject, Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { HttpService } from '../../services/http-service/http.service';
import { Recipe } from '../../assets/models/recipe.model';

@Injectable({
  providedIn: 'root',
})
export class ChatAPIService {
  private httpService = inject(HttpService);

  getRecipeSuggestions(ingredients: string): Observable<Recipe[]> {
    return this.httpService
      .post<Recipe[]>('/suggest_recipe', {
        ingredients: ingredients,
      })
      .pipe(
        map((res) => {
          return res || [];
        }),
      );
  }

  saveMessage(customerId: string | null, formData: FormData): Observable<any> {
    const url = `/customers/${customerId}/contacts/change-requests`;
    return this.httpService.postRaw<void>(url, formData);
  }
}
