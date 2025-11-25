export interface IFeature {
  image?: string;
  title?: string;
  description?: string;
  gradient?: string;
}

export interface IFeatureCardProps extends IFeature {}

interface IUser {
  image: string;
  name: string;
}

export interface IComment {
  user: IUser;
  rating: number;
  description: string;
  tags: string[];
}

export interface ICommentCardProps extends IComment {}
