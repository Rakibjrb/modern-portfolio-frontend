export interface IAchievement {
  _id: string;
  title: string;
  slug: string;
  thumbnail: string;
  order: number;
}

export interface IAchievementDetails extends IAchievement {
  images?: string[];
  details?: string;
  createdAt: string;
  updatedAt: string;
}
