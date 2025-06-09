import { Component } from '@angular/core';
import { UsersService } from './users.service';

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styles: [`
    .grid {
      display: grid;
    }

    article {
      margin-top: 50px;
    }
  `],
  standalone: false
})
export class UsersComponent {
  constructor(public users: UsersService) { }
}
