import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

/**
 * Re-exports modules and (in future) declares shared components/pipes/directives
 * needed by more than one feature module. Lazy-loaded feature modules import
 * SharedModule rather than reaching for these dependencies individually.
 */
@NgModule({
  imports: [CommonModule, ReactiveFormsModule],
  exports: [CommonModule, ReactiveFormsModule]
})
export class SharedModule {}
