import { AfterViewInit, Component, input, OnInit, output, signal } from '@angular/core';
import { IPost, IUser } from '../../pages/home/home.module';
import { UserNameUnderlinePipe } from '../../pipes/user-name-underline.pipe/user-name-underline.pipe';
import { DoubleClickLikeDirective } from '../../directives/double-click-like.directive/double-click-like.directive';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrl: './post.component.scss',
  imports: [UserNameUnderlinePipe, DoubleClickLikeDirective],
})
export class PostComponent{

  public readonly post = input.required<IPost>();
  public readonly user = input<IUser>();

  public readonly likePost = output<IUser>();
  public readonly outputCommentComponentFilho = output<IUser>();

  protected readonly isShowLike = signal(false);

  protected onLike() {

   this.isShowLike.set(true);

   setTimeout(() => this.isShowLike.set(false), 1000)
  }

  protected onCommentComponentFilho() {
    this.outputCommentComponentFilho.emit({
      userName: 'Lopes',
      id: 200,
      imageProfile: '',
    })
  }
}
