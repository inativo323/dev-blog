export interface IPost {
    imageUrl: string;
    description: string;
    amountLikes: number;
    comments: IComment[];
    userId: number;
}

export interface IUser {
    id: number;
    userName: string;
    imageProfile: string;
}

export interface IComment {
    userId: number;
    comment: string;
}