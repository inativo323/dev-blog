import { IPost } from "./home.module";

export const POSTS: IPost[] =  [
    {
        imageUrl: 'https://images.unsplash.com/photo-1536104968055-4d61aa56f46a?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        description: 'Estou codando',
        amountLikes: 12,
        comments: [
        {
            userId: 2,
            comment: 'Muito ruim de código',
        },
        {
            userId: 3,
            comment: 'Muito ruim de código',
        },
        {
            userId: 4,
            comment: 'Muito ruim de código',
        }
        ],
        userId: 1,
    },
    {
        imageUrl: 'https://images.unsplash.com/photo-1542395765-761de4ee9696?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHByb2dyYW1hZG9yfGVufDB8MnwwfHx8MA%3D%3D',
        description: 'código',
        amountLikes: 12,
        comments: [
        {
            userId: 2,
            comment: 'Muito ruim de código',
        },
        {
            userId: 3,
            comment: 'Muito ruim de código',
        },
        {
            userId: 4,
            comment: 'Muito ruim de código',
        }
        ],
        userId: 1,
    },
    {
        imageUrl: 'https://images.unsplash.com/photo-1523800503107-5bc3ba2a6f81?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        description: 'Meu código',
        amountLikes: 12,
        comments: [
            {
                userId: 2,
                comment: 'Muito ruim de código',
            },
            {
                userId: 3,
                comment: 'Muito ruim de código',
            },
            {
                userId: 4,
                comment: 'Muito ruim de código',
            }
        ],
        userId: 2,
    },
    
]

export const USERS = [
    {
      id: 1,
      userName: 'Lopes Tadeu',
      imageProfile: 'https://plus.unsplash.com/premium_photo-1770332638868-926d158d7e59?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      id: 2,
      userName: 'Tadeu',
      imageProfile: 'https://images.unsplash.com/photo-1665174273418-d384296ac09a?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      id: 3,
      userName: 'tetse',
      imageProfile: 'https://images.unsplash.com/photo-1665174273418-d384296ac09a?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      id: 4,
      userName: 'get',
      imageProfile: 'https://images.unsplash.com/photo-1665174273418-d384296ac09a?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
]