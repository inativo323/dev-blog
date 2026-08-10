import { Directive, output } from '@angular/core';

@Directive({
  selector: '[appDoubleClickLike]',
  host: {
    '(dblclick)': 'onLike($event)',
  }
})
export class DoubleClickLikeDirective {

  public readonly like = output<void>();

  protected onLike(event: MouseEvent) {
    event.preventDefault();
    this.like.emit();
  }
}
