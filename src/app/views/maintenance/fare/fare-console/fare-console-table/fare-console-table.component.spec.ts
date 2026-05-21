import { provideMockStore } from '@ngrx/store/testing';
import { mockInitialState } from '../../../../../testing/test-helpers';
import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FareConsoleTableComponent } from './fare-console-table.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { provideRouter } from '@angular/router';

describe('FareConsoleTableComponent', () => {
    let component: FareConsoleTableComponent;
    let fixture: ComponentFixture<FareConsoleTableComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TranslateModule.forRoot(), FareConsoleTableComponent],
            providers: [provideHttpClient(), provideMockStore({ initialState: mockInitialState }), provideRouter([])],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(FareConsoleTableComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create the component', () => {
        expect(component).toBeTruthy();
    });

    it('validateFareConsoleForm should return false when all fields are empty/zero', () => {
        component.fareConsoleSetting = {
            deckType: { id: 0, label: '' },
            blsStatus: 0,
            busId: '',
            date: '',
            time: '',
            complimentaryDays: 0,
            message: '',
        };
        const result = component.validateFareConsoleForm();
        expect(result).toBeFalse();
    });

    it('should render without errors', () => {
        expect(() => fixture.detectChanges()).not.toThrow();
    });
});
