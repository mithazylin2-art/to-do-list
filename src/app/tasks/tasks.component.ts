import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './tasks.component.html',
  styleUrls: ['./tasks.component.css']
})
export class TasksComponent {
  newTask = '';
  tasks: { text: string; date: string }[] = [];

  addTask() {
    if (this.newTask.trim()) {
      const date = new Date().toLocaleDateString();
      this.tasks.push({ text: this.newTask.trim(), date });
      this.newTask = '';
    }
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
  }
}