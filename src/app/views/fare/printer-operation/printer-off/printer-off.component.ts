import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonPopUp } from '@components/common-pop-up/common-pop-up.component';
import { routerUrls } from '@app/app.routes';

@Component({
    selector: 'printer-off',
    imports: [RouterModule, CommonPopUp],
    templateUrl: './printer-off.component.html',
    styleUrls: ['./printer-off.component.scss'],
})
export class PrinterOffComponent implements OnInit {
    constructor(private router: Router) {}

    ngOnInit() {}

    backToPrinterOperation(): void {
        this.router.navigate([`${routerUrls.private.fare.printerOperation.url}`]);
    }
}
