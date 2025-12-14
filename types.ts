export interface Testimonial {
  id: number;
  name: string;
  result: string;
  text: string;
  image: string;
  rating: number;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: 'dumbbell' | 'activity' | 'calendar' | 'users';
}

export interface FaqItem {
  question: string;
  answer: string;
}
