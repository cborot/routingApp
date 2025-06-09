import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsersService {
  users$!: Observable<any>

  constructor(private http: HttpClient) {
    this.users$ = this.http
      .get('https://dummyjson.com/users?limit=10')
      .pipe(
        map((obj: any) => {
          return obj.users;
        })
      );
  }
}
