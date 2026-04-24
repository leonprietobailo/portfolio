import { Component, OnInit, OnDestroy, PLATFORM_ID, Inject, HostListener } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit, OnDestroy {
  activeSection: string = '';
  private observer: IntersectionObserver | null = null;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (!this.isBrowser) return;
    
    // Check if user is at the bottom of the page
    // Using a 50px threshold to account for minor calculation differences
    const scrolledToBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 50;
    
    if (scrolledToBottom) {
      this.activeSection = 'contact';
    }
  }

  ngOnInit() {
    if (this.isBrowser) {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            // Only update if we're not at the absolute bottom
            const scrolledToBottom = window.innerHeight + window.scrollY >= document.body.offsetHeight - 50;
            if (!scrolledToBottom) {
              this.activeSection = entry.target.id;
            }
          }
        });
      }, {
        root: null,
        rootMargin: '-20% 0px -60% 0px', // More balanced trigger area
        threshold: 0
      });

      // Observe the sections
      setTimeout(() => {
        const sections = ['stack', 'experience', 'education', 'projects', 'contact'];
        sections.forEach(id => {
          const el = document.getElementById(id);
          if (el) this.observer?.observe(el);
        });
      }, 500); // Slight delay to ensure DOM is ready
    }
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
