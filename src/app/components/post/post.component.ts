import { Component, input, output } from '@angular/core';
import { IPost, IUser } from '../../pages/home/home.module';
import { USER_LOGGED } from '../../app.constants';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrl: './post.component.scss'
})
export class PostComponent {

  public readonly post = input.required<IPost>();
  public readonly user = input<IUser>();

  public readonly likePost = output<IUser>();
  public readonly outputCommentComponentFilho = output<IUser>();

  protected onLike() {
    this.likePost.emit({
      userName: 'tadeu',
      id: 200,
      imageProfile: '',
    });
  }

  protected onCommentComponentFilho() {
    this.outputCommentComponentFilho.emit({
      userName: 'Lopes',
      id: 200,
      imageProfile: '',
    })
  }
}
