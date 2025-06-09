import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  estAuth$ = new BehaviorSubject(false);
  token$ = new BehaviorSubject("");

  connexion() {
    setTimeout(() => {
      this.token$.next('HtEQlb42mA/tVLDH/fq67cecJIsUbe?mSYKHLXnuVJqVmov8-D4JUkHqyvtYlKxJ')
      this.estAuth$.next(true);
    }, 800);
  }

  deconnexion() {
    setTimeout(() => {
      this.token$.next('');
      this.estAuth$.next(false);
    }, 500);
  }
}
