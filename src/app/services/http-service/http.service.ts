import {
  HttpClient,
  HttpErrorResponse,
  HttpParams,
} from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../assets/environments/environment';

@Injectable({
  providedIn: 'root',
})
export class HttpService {
  private backendUrl = environment.backendUrlApi;
  http = inject(HttpClient);

  get<T>(path: string, params?: HttpParams): Observable<T | null> {
    return this.http
      .get<T>(this.url(path), { params })
      .pipe(catchError(this.handleError<T>('get', path)));
  }

  getById<T>(
    path: string,
    id: string,
    params?: HttpParams,
  ): Observable<T | null>;
  getById<T>(path: string, params?: HttpParams): Observable<T | null>;

  getById<T>(
    path: string,
    idOrParams?: string | HttpParams,
    maybeParams?: HttpParams,
  ): Observable<T | null> {
    let finalPath = path;
    let params: HttpParams | undefined;

    if (typeof idOrParams === 'string') {
      finalPath = `${path}/${encodeURIComponent(idOrParams)}`;
      params = maybeParams;
    } else {
      params = idOrParams;
    }

    return this.http
      .get<T>(this.url(finalPath), { params })
      .pipe(catchError(this.handleError<T>('getById', finalPath)));
  }

  post<T>(path: string, body: unknown): Observable<T | null> {
    return this.http
      .post<T>(this.url(path), body)
      .pipe(catchError(this.handleError<T>('post', path)));
  }
  patch<T>(
    path: string,
    id: string,
    body: unknown,
    operation?: string,
  ): Observable<T | null> {
    const url = operation
      ? this.url(`${path}/${encodeURIComponent(id)}?${operation}`)
      : this.url(`${path}/${encodeURIComponent(id)}`);
    return this.http
      .patch<T>(url, body)
      .pipe(catchError(this.handleError<T>('patch', `${path}/${id}`)));
  }

  private url(path: string): string {
    if (!path.startsWith('/')) path = `/${path}`;
    return `${this.backendUrl}${path}`;
  }

  private handleError<T>(operation: string, path: string) {
    return (error: HttpErrorResponse): Observable<T | null> => {
      if (error.status === 403) {
      }
      throw error;
    };
  }

  postRaw<T>(path: string, body: unknown): Observable<T> {
    return this.http.post<T>(this.url(path), body);
  }
}
