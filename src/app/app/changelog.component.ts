import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  imports: [MatButtonModule, MatDialogModule],
  changeDetection: ChangeDetectionStrategy.Eager,
  templateUrl: 'changelog.component.html',
})
export class ChangelogComponent {

}
