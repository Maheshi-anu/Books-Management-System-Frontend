import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-edit-book',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-book.component.html',
  styleUrls: ['./edit-book.component.css']
})
export class EditBookComponent {
  @Input() book!: Book;
  @Output() bookUpdated = new EventEmitter<Book>();
  @Output() error = new EventEmitter<string>();
  @Output() cancelled = new EventEmitter<void>();

  editedBook: Book = {
    id: 0,
    title: '',
    author: '',
    isbn: '',
    publicationDate: ''
  };

  loading = false;
  validationErrors: { [key: string]: string } = {};

  constructor(private bookService: BookService) {}

  ngOnInit(): void {
    this.editedBook = { ...this.book };
    if (this.editedBook.publicationDate) {
      const date = new Date(this.editedBook.publicationDate);
      this.editedBook.publicationDate = date.toISOString().split('T')[0];
    }
  }

  validateForm(): boolean {
    this.validationErrors = {};

    if (!this.editedBook.title || this.editedBook.title.trim() === '') {
      this.validationErrors['title'] = 'Title is required';
    }

    if (!this.editedBook.author || this.editedBook.author.trim() === '') {
      this.validationErrors['author'] = 'Author is required';
    }

    if (!this.editedBook.publicationDate) {
      this.validationErrors['publicationDate'] = 'Publication Date is required';
    }

    return Object.keys(this.validationErrors).length === 0;
  }

  submitForm(): void {
    if (!this.validateForm()) {
      return;
    }

    this.loading = true;

    const bookToUpdate = {
      ...this.editedBook,
      publicationDate: new Date(this.editedBook.publicationDate).toISOString()
    };

    this.bookService.updateBook(this.editedBook.id, bookToUpdate).subscribe({
      next: (updatedBook: Book) => {
        this.loading = false;
        this.bookUpdated.emit(updatedBook);
      },
      error: (err: any) => {
        this.loading = false;
        console.error('Error updating book:', err);
        this.error.emit('Failed to update book. Please try again.');
      }
    });
  }

  cancelForm(): void {
    this.cancelled.emit();
  }

  getErrorMessage(field: string): string {
    return this.validationErrors[field] || '';
  }

  hasError(field: string): boolean {
    return !!this.validationErrors[field];
  }
}
