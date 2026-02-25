import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',   // ✅ must match file name
  styleUrls: ['./home.component.css']     // ✅ must match file name
})
export class HomeComponent {
  constructor(private router: Router) {}

  goToTasks() {
    this.router.navigate(['/tasks']);    // ✅ navigation works
  }
}