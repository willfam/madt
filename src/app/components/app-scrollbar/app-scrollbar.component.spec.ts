import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppScrollBar } from './app-scrollbar.component';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { provideMockStore } from '@ngrx/store/testing';
import { mockInitialState } from '../../testing/test-helpers';
import { provideHttpClient } from '@angular/common/http';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { provideRouter } from '@angular/router';

describe('AppScrollBar', () => {
    let component: AppScrollBar;
    let fixture: ComponentFixture<AppScrollBar>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TranslateModule.forRoot(), NgScrollbarModule, AppScrollBar],
            providers: [provideHttpClient(), provideMockStore({ initialState: mockInitialState }), provideRouter([])],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(AppScrollBar);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create the component', () => {
        expect(component).toBeTruthy();
    });

    describe('ngOnChanges', () => {
        it('should call scrollTo if isScrollTop is true', () => {
            component.scrollbarRef = {
                scrollTo: jasmine.createSpy('scrollTo'),
            } as any;

            component.isScrollTop = true;
            component.ngOnChanges();
            expect(component.scrollbarRef?.scrollTo).toHaveBeenCalledWith({ top: 0, duration: 300 });
        });

        it('should not call scrollTo if isScrollTop is false', () => {
            component.scrollbarRef = {
                scrollTo: jasmine.createSpy('scrollTo'),
            } as any;

            component.isScrollTop = false;
            component.ngOnChanges();
            expect(component.scrollbarRef?.scrollTo).not.toHaveBeenCalled();
        });
    });

    describe('updateThumbTranslation', () => {
        it('should update thumb translation based on scroll ratio', () => {
            const parent = document.createElement('div');
            const thumb = document.createElement('div');
            thumb.className = 'ng-scrollbar-thumb';
            Object.defineProperty(thumb, 'offsetHeight', { value: 10, configurable: true });

            const track = document.createElement('div');
            track.className = 'ng-scrollbar-track';
            Object.defineProperty(track, 'offsetHeight', { value: 50, configurable: true });

            parent.appendChild(thumb);
            parent.appendChild(track);

            const setAttributeSpy = spyOn(thumb, 'setAttribute');

            spyOn(parent, 'querySelector').and.callFake((selector: string) => {
                if (selector === '.ng-scrollbar-thumb') return thumb;
                if (selector === '.ng-scrollbar-track') return track;
                return null;
            });

            component.updateThumbTranslation(20, 100, 60, parent);
            expect(setAttributeSpy).toHaveBeenCalledWith('style', 'transform: translateY(20px)');
        });

        it('should fallback to document if parent is null', () => {
            const thumb = document.createElement('div');
            const setAttributeSpy = spyOn(thumb, 'setAttribute');

            spyOn(document, 'querySelector').and.callFake((selector: string) => {
                if (selector === '.ng-scrollbar-thumb') {
                    Object.defineProperty(thumb, 'offsetHeight', { value: 20, configurable: true });
                    return thumb;
                }
                if (selector === '.ng-scrollbar-track') {
                    const track = document.createElement('div');
                    Object.defineProperty(track, 'offsetHeight', { value: 100, configurable: true });
                    return track;
                }
                return null;
            });

            component.updateThumbTranslation(50, 200, 100, null);
            expect(setAttributeSpy).toHaveBeenCalledWith('style', 'transform: translateY(40px)');
        });
    });

    describe('ngAfterViewInit', () => {
        it('should subscribe to scroll event and call updateThumbTranslation', () => {
            const updateThumbSpy = spyOn(component, 'updateThumbTranslation');

            const mockElement = document.createElement('div');
            Object.defineProperty(mockElement, 'scrollTop', { value: 50, configurable: true });
            Object.defineProperty(mockElement, 'scrollHeight', { value: 200, configurable: true });
            Object.defineProperty(mockElement, 'clientHeight', { value: 100, configurable: true });

            component.scrollbarRef = {
                viewport: {
                    nativeElement: mockElement,
                },
            } as any;

            component.ngAfterViewInit();
            mockElement.dispatchEvent(new Event('scroll'));

            expect(updateThumbSpy).toHaveBeenCalledWith(50, 200, 100, null);
        });
    });

    describe('ngOnDestroy', () => {
        it('should emit and complete destroy$ subject', () => {
            const nextSpy = spyOn((component as any).destroy$, 'next');
            const completeSpy = spyOn((component as any).destroy$, 'complete');

            component.ngOnDestroy();

            expect(nextSpy).toHaveBeenCalled();
            expect(completeSpy).toHaveBeenCalled();
        });
    });
});
