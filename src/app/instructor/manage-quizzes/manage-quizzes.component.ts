// src/app/instructor/manage-quizzes/manage-quizzes.component.ts
import { Component, OnInit } from '@angular/core';
import { QuizService, Quiz } from '../../services/quiz.service';

@Component({
  selector: 'app-manage-quizzes',
  templateUrl: './manage-quizzes.component.html',
  styleUrls: ['./manage-quizzes.component.css']
})
export class ManageQuizzesComponent implements OnInit {
  quizzes: Quiz[] = [];

  constructor(private quizService: QuizService) {}

  ngOnInit(): void {
    // For simplicity, get all quizzes
    this.quizService.getQuizzesByCourse(0).subscribe(quizzes => { 
      this.quizzes = quizzes;
    });
  }
}
