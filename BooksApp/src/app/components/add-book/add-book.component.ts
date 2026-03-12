import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-add-book',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-book.component.html',
  styleUrls: ['./add-book.component.css']
})
export class AddBookComponent {
  @Output() bookAdded = new EventEmitter<Book>();
  @Output() error = new EventEmitter<string>();
  @Output() cancelled = new EventEmitter<void>();

  newBook: Book = {
    id: 0,
    title: '',
    author: '',
    isbn: '',
    publicationDate: new Date().toISOString().split('T')[0]
  };

  loading = false;
  validationErrors: { [key: string]: string } = {};

  constructor(private bookService: BookService) {}

  validateForm(): boolean {
    this.validationErrors = {};

    if (!this.newBook.title || this.newBook.title.trim() === '') {
      this.validationErrors['title'] = 'Title is required';
    }

    if (!this.newBook.author || this.newBook.author.trim() === '') {
      this.validationErrors['author'] = 'Author is required';
    }

    if (!this.newBook.publicationDate) {
      this.validationErrors['publicationDate'] = 'Publication Date is required';
    }

    return Object.keys(this.validationErrors).length === 0;
  }

  submitForm(): void {
    if (!this.validateForm()) {
      return;
    }

    this.loading = true;

    const bookToAdd = {
      ...this.newBook,
      publicationDate: new Date(this.newBook.publicationDate).toISOString()
    };

    this.bookService.createBook(bookToAdd).subscribe({
      next: (createdBook: Book) => {
        this.loading = false;
        this.bookAdded.emit(createdBook);
        this.resetForm();
      },
      error: (err: any) => {
        this.loading = false;
        console.error('Error creating book:', err);
        this.error.emit('Failed to create book. Please try again.');
      }
    });
  }

  cancelForm(): void {
    this.resetForm();
    this.cancelled.emit();
  }

  resetForm(): void {
    this.newBook = {
      id: 0,
      title: '',
      author: '',
      isbn: '',
      publicationDate: new Date().toISOString().split('T')[0]
    };
    this.validationErrors = {};
  }

  getErrorMessage(field: string): string {
    return this.validationErrors[field] || '';
  }

  hasError(field: string): boolean {
    return !!this.validationErrors[field];
  }
}
