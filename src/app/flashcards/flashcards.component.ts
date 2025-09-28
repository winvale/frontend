import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FlashcardService, FlashcardResponseDto, WordDto, ProgressDto } from '../services/flashcard.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-flashcards',
  imports: [CommonModule],
  templateUrl: './flashcards.component.html',
  styleUrl: './flashcards.component.css'
})
export class FlashcardsComponent implements OnInit {
  currentCard: WordDto | null = null;
  progress: ProgressDto | null = null;
  loading = false;
  error = '';
  userName = '';

  private touchStartX = 0;
  private touchEndX = 0;

  constructor(
    private flashcardService: FlashcardService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    const user = this.authService.getCurrentUser();
    this.userName = user ? user.nombre : 'User';
    this.loadNextCard();
  }

  loadNextCard() {
    this.loading = true;
    this.error = '';
    this.flashcardService.getNextFlashcard().subscribe({
      next: (response) => {
        this.currentCard = response.word;
        this.progress = response.progress;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load flashcard.';
        this.loading = false;
      }
    });
  }

  onLike() {
    if (this.currentCard) {
      this.swipeCard(this.currentCard.id, 'like');
    }
  }

  onDislike() {
    if (this.currentCard) {
      this.swipeCard(this.currentCard.id, 'dislike');
    }
  }

  private swipeCard(wordId: number, action: 'like' | 'dislike') {
    this.flashcardService.swipeFlashcard({ wordId, action }).subscribe({
      next: () => {
        this.loadNextCard();
      },
      error: (err) => {
        this.error = 'Failed to swipe.';
      }
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  // Touch events for swipe
  @HostListener('touchstart', ['$event'])
  onTouchStart(event: TouchEvent) {
    this.touchStartX = event.changedTouches[0].screenX;
  }

  @HostListener('touchend', ['$event'])
  onTouchEnd(event: TouchEvent) {
    this.touchEndX = event.changedTouches[0].screenX;
    this.handleSwipe();
  }

  private handleSwipe() {
    const deltaX = this.touchEndX - this.touchStartX;
    const minSwipeDistance = 50;

    if (Math.abs(deltaX) > minSwipeDistance) {
      if (deltaX > 0) {
        this.onLike(); // Swipe right = like
      } else {
        this.onDislike(); // Swipe left = dislike
      }
    }
  }
}
