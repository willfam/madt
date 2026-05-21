import { Component, OnDestroy, ViewChild, Input, OnChanges } from '@angular/core'; // Add ViewChild import here
import { NgScrollbarModule, NgScrollbar } from 'ngx-scrollbar';
import { Subject, fromEvent } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
    selector: 'app-scrollbar',
    imports: [NgScrollbarModule],
    templateUrl: './app-scrollbar.component.html',
    styleUrls: ['./app-scrollbar.component.scss'],
})
export class AppScrollBar implements OnDestroy, OnChanges {
    private destroy$ = new Subject<void>(); // A single Subject to manage all cleanup
    @ViewChild(NgScrollbar) scrollbarRef?: NgScrollbar; // Now ViewChild is correctly imported
    @Input() isScrollTop?: boolean = false;

    constructor() {}

    ngOnChanges() {
        if (this.isScrollTop) {
            this.scrollbarRef?.scrollTo({ top: 0, duration: 300 });
        }
    }

    updateThumbTranslation(scrollTop: number, scrollHeight: number, clientHeight: number, parent: HTMLElement | null) {
        const rootDocument = parent || document;
        const thumb = rootDocument.querySelector('.ng-scrollbar-thumb') as HTMLElement;
        const track = rootDocument.querySelector('.ng-scrollbar-track') as HTMLElement;
        const trackHeight = track?.offsetHeight || clientHeight; // height of the scrollbar track

        const scrollRatio = scrollTop / (scrollHeight - clientHeight);
        const maxThumbTravel = trackHeight - thumb?.offsetHeight || 0;

        const translateY = scrollRatio * maxThumbTravel;

        if (thumb) {
            thumb.setAttribute('style', `transform: translateY(${translateY}px)`);
        }
    }

    ngAfterViewInit() {
        const scrollElement = this.scrollbarRef?.viewport?.nativeElement;
        if (scrollElement) {
            fromEvent(scrollElement, 'scroll')
                .pipe(takeUntil(this.destroy$))
                .subscribe(() => {
                    const parent = scrollElement.parentElement || null;
                    const scrollTop = scrollElement.scrollTop;
                    const scrollHeight = scrollElement.scrollHeight;
                    const clientHeight = scrollElement.clientHeight;
                    this.updateThumbTranslation(scrollTop, scrollHeight, clientHeight, parent);
                });
        }
    }

    // Clean up observables when component is destroyed
    ngOnDestroy() {
        // Emit to destroy all active subscriptions
        this.destroy$.next();
        this.destroy$.complete();
    }
}
