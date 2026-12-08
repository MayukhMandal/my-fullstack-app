import { Component, inject, OnInit, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

interface TodoItem {
  id: number;
  name: string;
  done: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <main style="font-family: system-ui, sans-serif; max-width: 600px; margin: 2rem auto;">
      <h1>Angular + C# on Kubernetes</h1>
      @if (error()) {
        <p style="color: red;">{{ error() }}</p>
      } @else {
        <ul>
          @for (item of items(); track item.id) {
            <li>{{ item.done ? '✅' : '⏳' }} {{ item.name }}</li>
          }
        </ul>
      }
    </main>
  `
})
export class App implements OnInit {
  private http = inject(HttpClient);
  items = signal<TodoItem[]>([]);
  error = signal<string | null>(null);

  ngOnInit() {
    this.http.get<TodoItem[]>('/api/items').subscribe({
      next: (data) => this.items.set(data),
      error: (err) => this.error.set('Could not reach C# API: ' + err.message)
    });
  }
}