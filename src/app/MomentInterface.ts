export interface MomentInterface {
    id?: number;
    title: string;
    description: string;
    image: string;
    createdAt: string;
    updateAt: string;
    comments?: [{text: string; username: string}];
}