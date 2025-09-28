import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface WordDto {
  id: number;
  englishWord: string;
  imageUrl: string;
  definition: string;
  example: string;
}

export interface ProgressDto {
  wordsSeen: number;
  currentWordIndex: number;
  lastActivity: string;
  sessionCount: number;
}

export interface FlashcardResponseDto {
  word: WordDto;
  progress: ProgressDto;
}

export interface SwipeRequestDto {
  wordId: number;
  action: 'like' | 'dislike';
}

@Injectable({
  providedIn: 'root'
})
export class FlashcardService {
  private apiUrl = '/api/flashcards';

  constructor(private http: HttpClient) { }

  getNextFlashcard(): Observable<FlashcardResponseDto> {
    return this.http.get<FlashcardResponseDto>(`${this.apiUrl}/next`);
  }

  swipeFlashcard(swipe: SwipeRequestDto): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/swipe`, swipe);
  }

  getProgress(): Observable<ProgressDto> {
    return this.http.get<ProgressDto>(`${this.apiUrl}/progress`);
  }
}
