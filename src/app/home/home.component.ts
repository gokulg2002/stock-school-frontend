import { Component, AfterViewInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { Router, NavigationStart, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  @ViewChild('homepageVideo', { static: false }) videoElement!: ElementRef<HTMLVideoElement>;
  routerSubscription: Subscription;

  constructor(private router: Router) { 
    // Subscribe to router events to control video playback
    this.routerSubscription = this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        // Pause the video when navigation starts
        if (this.videoElement?.nativeElement) {
          this.videoElement.nativeElement.pause();
        }
      } else if (event instanceof NavigationEnd) {
        // Play the video when navigation ends
        if (this.videoElement?.nativeElement && event.url === '/') {
          this.videoElement.nativeElement.play();
        }
      }
    });
  }

  ngAfterViewInit(): void {
    // Initial play after the view is ready
    if (this.videoElement?.nativeElement) {
      this.videoElement.nativeElement.play();
    }
  }

  ngOnDestroy(): void {
    // Unsubscribe to prevent memory leaks
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }
}