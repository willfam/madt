import { provideMockStore } from '@ngrx/store/testing';
import { mockInitialState } from '../../../testing/test-helpers';
import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { FareLayoutComponent } from './layout.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { provideRouter } from '@angular/router';

describe('FareLayoutComponent', () => {
    let component: FareLayoutComponent;
    let fixture: ComponentFixture<FareLayoutComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TranslateModule.forRoot(), FareLayoutComponent],
            providers: [provideHttpClient(), provideMockStore({ initialState: mockInitialState }), provideRouter([])],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(FareLayoutComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create the component', () => {
        expect(component).toBeTruthy();
    });

    describe('ngOnInit / ngOnDestroy', () => {
        it('should initialize and destroy without errors', () => {
            expect(() => {
                component.ngOnInit();
                component.ngOnDestroy();
            }).not.toThrow();
        });
    });

    describe('handleConfirmLock', () => {
        it('should execute without errors', () => {
            expect(() => {
                (component as any).handleConfirmLock();
            }).not.toThrow();
        });
    });

    describe('navigate', () => {
        it('should execute without errors', () => {
            expect(() => {
                (component as any).navigate();
            }).not.toThrow();
        });
    });

    describe('messValidation', () => {
        it('should execute without errors', () => {
            expect(() => {
                (component as any).messValidation();
            }).not.toThrow();
        });
    });

    describe('handleConfirmLanguage', () => {
        it('should execute without errors', () => {
            expect(() => {
                (component as any).handleConfirmLanguage();
            }).not.toThrow();
        });
    });

    describe('closePopUpHandler', () => {
        it('should execute without errors', () => {
            expect(() => {
                (component as any).closePopUpHandler();
            }).not.toThrow();
        });
    });

    describe('handleChangeAudioVolume', () => {
        it('should execute without errors', () => {
            expect(() => {
                (component as any).handleChangeAudioVolume();
            }).not.toThrow();
        });
    });

    describe('handleUnlockSuccess', () => {
        it('should execute without errors', () => {
            expect(() => {
                (component as any).handleUnlockSuccess();
            }).not.toThrow();
        });
    });

    describe('handleLockScreen', () => {
        it('should execute without errors', () => {
            expect(() => {
                (component as any).handleLockScreen();
            }).not.toThrow();
        });
    });

    describe('handleClickLock', () => {
        it('should execute without errors', () => {
            expect(() => {
                (component as any).handleClickLock();
            }).not.toThrow();
        });
    });
});
