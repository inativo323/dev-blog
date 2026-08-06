import { Component, OnInit, signal } from '@angular/core';
import { IPost, IUser } from './home.module';
import { POSTS, USERS } from './home.constants';
import { PostComponent } from '../../components/post/post.component';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  imports: [PostComponent],
})
export class HomeComponent {

  protected readonly posts = signal<IPost[]>(POSTS);

  protected readonly users = signal<IUser[]>(USERS);

  protected getUser(userId: number) {
    const user = this.users().find((user) => user.id === userId);

    return user;
  }

  protected onLikePost(user: IUser) {
    console.log(user)

    alert(`${user.userName} curtiu uma foto`);

  }

  protected onCommentComponentPai(info: IUser) {
    console.log(info)

    alert(`${info.userName} comentou em uma foto`);
  }
}
