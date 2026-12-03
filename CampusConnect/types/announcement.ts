export type AnnouncementCategory = 'Academic' | 'Events' | 'Notice';

export interface Announcement {
  id: string;
  title: string;
  category: AnnouncementCategory;
  details: string;
  read: boolean;
}