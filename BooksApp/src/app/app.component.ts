import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookService } from './services/book.service';
import { Book } from './models/book.model';
import { BookListComponent } from './components/book-list/book-list.component';
import { AddBookComponent } from './components/add-book/add-book.component';
import { EditBookComponent } from './components/edit-book/edit-book.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, BookListComponent, AddBookComponent, EditBookComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'Books Management System';
  books: Book[] = [];
  selectedBook: Book | null = null;
  isAddingBook = false;
  isEditingBook = false;
  loading = false;
  error: string | null = null;

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.loading = true;
    this.error = null;
    this.bookService.getAllBooks().subscribe({
      next: (books: Book[]) => {
        this.books = books;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error loading books:', error);
        this.error = 'Failed to load books. Make sure the backend API is running at https://localhost:5001';
        this.loading = false;
      }
    });
  }

  startAddingBook(): void {
    this.isAddingBook = true;
    this.selectedBook = null;
    this.isEditingBook = false;
  }

  onBookAdded(book: Book): void {
    this.books.push(book);
    this.isAddingBook = false;
    this.error = null;
  }

  onAddError(error: string): void {
    this.error = error;
  }

  startEditingBook(book: Book): void {
    this.selectedBook = { ...book };
    this.isEditingBook = true;
    this.isAddingBook = false;
  }

  onBookUpdated(updatedBook: Book): void {
    const index = this.books.findIndex(b => b.id === updatedBook.id);
    if (index !== -1) {
      this.books[index] = updatedBook;
    }
    this.isEditingBook = false;
    this.selectedBook = null;
    this.error = null;
  }

  onEditError(error: string): void {
    this.error = error;
  }

  deleteBook(book: Book): void {
    if (confirm(`Are you sure you want to delete "${book.title}"?`)) {
      this.bookService.deleteBook(book.id).subscribe({
        next: () => {
          this.books = this.books.filter(b => b.id !== book.id);
          this.error = null;
        },
        error: (error: any) => {
          console.error('Error deleting book:', error);
          this.error = 'Failed to delete book';
        }
      });
    }
  }

  cancelAddEdit(): void {
    this.isAddingBook = false;
    this.isEditingBook = false;
    this.selectedBook = null;
  }

  dismissError(): void {
    this.error = null;
  }
}
