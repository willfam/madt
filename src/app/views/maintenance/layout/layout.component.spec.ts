import { provideMockStore } from '@ngrx/store/testing';
import { mockInitialState } from '../../../testing/test-helpers';
import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MaintenanceLayoutComponent } from './layout.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { provideRouter } from '@angular/router';

describe('MaintenanceLayoutComponent', () => {
    let component: MaintenanceLayoutComponent;
    let fixture: ComponentFixture<MaintenanceLayoutComponent>;
    let router: Router;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TranslateModule.forRoot(), MaintenanceLayoutComponent],
            providers: [provideHttpClient(), provideMockStore({ initialState: mockInitialState }), provideRouter([])],
            schemas: [NO_ERRORS_SCHEMA],
        }).compileComponents();

        fixture = TestBed.createComponent(MaintenanceLayoutComponent);
        component = fixture.componentInstance;
        router = TestBed.inject(Router);
        fixture.detectChanges();
    });

    it('should create the component', () => {
        expect(component).toBeTruthy();
    });

    it('should initialize loading to true', () => {
        expect(component.loading).toBeTrue();
    });

    it('should initialize ignitionOff with show: false', () => {
        expect(component.ignitionOff.show).toBeFalse();
    });

    it('should initialize notification with show: false', () => {
        expect(component.notification.show).toBeFalse();
    });

    it('should initialize activeLogoutPopup to false', () => {
        expect(component.activeLogoutPopup).toBeFalse();
    });

    it('should initialize showPopUp to null', () => {
        expect(component.showPopUp).toBeNull();
    });

    it('handleClosePopup should close the notification', () => {
        component.notification = { show: true, message: 'test' };
        component.handleClosePopup();
        expect(component.notification).toEqual({ show: false, message: '' });
    });

    it('handleActiveLogoutPopup should set activeLogoutPopup to true', () => {
        component.handleActiveLogoutPopup();
        expect(component.activeLogoutPopup).toBeTrue();
    });

    it('handleLogout(false) should set activeLogoutPopup to false', () => {
        component.activeLogoutPopup = true;
        component.handleLogout(false);
        expect(component.activeLogoutPopup).toBeFalse();
    });

    it('closePopUpHandler should set showPopUp to null', () => {
        component.showPopUp = { title: 'Test', type: 'error' };
        component.closePopUpHandler();
        expect(component.showPopUp).toBeNull();
    });

    it('resetAllPopUpHandler should reset all popup states', () => {
        component.showPopUp = { title: 'Test', type: 'error' };
        component.ignitionOff = { show: true };
        component.notification = { show: true, message: 'msg' };
        component.activeLogoutPopup = true;
        component.resetAllPopUpHandler();
        expect(component.showPopUp).toBeNull();
        expect(component.ignitionOff.show).toBeFalse();
        expect(component.notification.show).toBeFalse();
        expect(component.activeLogoutPopup).toBeFalse();
    });

    it('messValidation should invoke callback when timestamp >= currentMainPageMess', () => {
        const callback = jasmine.createSpy('callback');
        const now = new Date().getTime();
        const result = component.messValidation(now, 0, callback);
        expect(callback).toHaveBeenCalled();
        expect(result).toBe(now);
    });

    it('messValidation should NOT invoke callback when timestamp < currentMainPageMess', () => {
        const callback = jasmine.createSpy('callback');
        const negative = -1;
        const future = new Date().getTime();
        const result = component.messValidation(negative, future, callback);
        expect(callback).not.toHaveBeenCalled();
        expect(result).toBe(0);
    });

    it('navigate should not navigate if current route is the same', () => {
        const navigateSpy = spyOn(router, 'navigate');
        (component as any).currentRoute = '/maintenance';
        component.navigate('/maintenance');
        expect(navigateSpy).not.toHaveBeenCalled();
    });

    it('navigate should navigate if route differs', () => {
        const navigateSpy = spyOn(router, 'navigate');
        (component as any).currentRoute = '/maintenance/fare';
        component.navigate('/maintenance/log-off');
        expect(navigateSpy).toHaveBeenCalledWith(['/maintenance/log-off']);
    });
});
