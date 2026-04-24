import { Component, Input, ElementRef, OnInit, OnDestroy, PLATFORM_ID, Inject, Output, EventEmitter } from '@angular/core';
import { TimelineItemDto } from '../../../models/timeline-item';
import { isPlatformBrowser, CommonModule } from '@angular/common';

@Component({
  selector: 'app-timeline-item',
  imports: [CommonModule],
  templateUrl: './timeline-item.html',
  styleUrl: './timeline-item.css',
})
export class TimelineItem implements OnInit, OnDestroy {
  @Input() item!: TimelineItemDto;
  @Output() activeChange = new EventEmitter<boolean>();
  
  _isActive = false;

  get isActive() {
    return this._isActive;
  }

  set isActive(value: boolean) {
    if (this._isActive !== value) {
      this._isActive = value;
      this.activeChange.emit(value);
    }
  }

  private observer: IntersectionObserver | null = null;

  constructor(private el: ElementRef, @Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      this.observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              this.isActive = true;
            }, 50);
          } else {
            this.isActive = false;
          }
        });
      }, {
        root: null,
        rootMargin: '-10% 0px -10% 0px', // Triggers when item is in the middle 80% of the screen
        threshold: 0
      });

      this.observer.observe(this.el.nativeElement);
    }
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
