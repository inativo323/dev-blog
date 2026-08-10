import { Component, inject, OnInit, signal } from '@angular/core';
import { IPost, IUser } from './home.module';
import { POSTS, USERS } from './home.constants';
import { PostComponent } from '../../components/post/post.component';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  imports: [PostComponent],
})
export class HomeComponent implements OnInit{

  private readonly route = inject(ActivatedRoute);

  protected readonly posts = signal<IPost[]>([]);

  protected readonly users = signal<IUser[]>([]);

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

  public ngOnInit(): void {

    this.route.queryParams.subscribe((query) => {
      this.users.set(USERS);

      const postsFiltered = POSTS.filter((post) => post.userId == query?.['id']);

      this.posts.set(query?.['id'] ? postsFiltered : POSTS);
    })

  }
}
