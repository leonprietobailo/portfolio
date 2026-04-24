import { Component, Input, OnInit, ElementRef, ViewChild, AfterViewInit, HostListener, Inject, PLATFORM_ID } from '@angular/core';
import { TimelineItem } from './timeline-item/timeline-item';
import { TimelineItemDto } from '../../models/timeline-item';
import { CommonModule, isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-timeline',
  imports: [TimelineItem, CommonModule],
  templateUrl: './timeline.html',
  styleUrl: './timeline.css',
})
export class Timeline implements AfterViewInit {
  @Input() title!: string;
  @Input() description!: string;
  @Input() timelineItems!: TimelineItemDto[];
  @Input() id!: string;

  @ViewChild('container') containerRef!: ElementRef;

  activeHeight = 0;
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngAfterViewInit() {
    this.updateLineHeight();
  }

  @HostListener('window:scroll', [])
  onScroll() {
    this.updateLineHeight();
  }

  updateLineHeight() {
    if (!this.isBrowser || !this.containerRef) return;

    const rect = this.containerRef.nativeElement.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    
    // Trigger line is the middle of the viewport
    const triggerPoint = windowHeight * 0.5;
    
    // Calculate how far we've scrolled into the container
    const scrolledDistance = triggerPoint - rect.top;
    
    if (scrolledDistance < 0) {
      this.activeHeight = 0; // Above container
    } else if (scrolledDistance > rect.height) {
      this.activeHeight = rect.height; // Passed container
    } else {
      this.activeHeight = scrolledDistance; // Flowing exactly with scroll
    }
  }
}
