import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonPopUp } from '@components/common-pop-up/common-pop-up.component';
import { routerUrls } from '@app/app.routes';

@Component({
    selector: 'printer-on',
    imports: [RouterModule, CommonPopUp],
    templateUrl: './printer-on.component.html',
    styleUrls: ['./printer-on.component.scss'],
})
export class PrinterOnComponent implements OnInit {
    constructor(private router: Router) {}

    ngOnInit() {}

    backToPrinterOperation(): void {
        this.router.navigate([`${routerUrls.private.fare.printerOperation.url}`]);
    }
}
