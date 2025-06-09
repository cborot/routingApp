import { Routes} from '@angular/router';
import { UsersComponent } from './users/users.component';
import { AccueilComponent } from './accueil.component';
import { authGuard } from './auth.guard';

export const routes: Routes = [
  {path: 'utilisateurs', component: UsersComponent, canActivate: [authGuard]},
  {path: '', component: AccueilComponent},
];
