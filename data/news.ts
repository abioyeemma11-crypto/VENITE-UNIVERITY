export interface NewsItem {
  id: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  image: string;
  readTime: string;
}

export const newsData: NewsItem[] = [
  {
    id: "news-1",
    title: "Venite University Launches Multidisciplinary AI Research Lab",
    date: "July 12, 2026",
    category: "Research & Innovation",
    summary: "In partnership with leading global technology firms, Venite University has commissioned a state-of-the-art artificial intelligence research center. The laboratory will focus on machine learning applications for public health diagnostics and agricultural sustainability across Sub-Saharan Africa.",
    image: "https://picsum.photos/seed/ailab/600/400",
    readTime: "4 min read"
  },
  {
    id: "news-2",
    title: "Presidential Scholarship Board Awards 150 Elite Merit Scholarships",
    date: "June 28, 2026",
    category: "Academic Excellence",
    summary: "Venite University has announced the recipients of the 2026 Merit-Based Scholarships. Over 150 exceptional first-year students across the computer science, business administration, and nursing programs have been granted full tuition coverage and monthly stipends.",
    image: "https://picsum.photos/seed/scholarship/600/400",
    readTime: "3 min read"
  },
  {
    id: "news-3",
    title: "Venite Athletics Clinches Regional Inter-Collegiate Soccer Championship",
    date: "May 15, 2026",
    category: "Campus Life",
    summary: "Our university varsity sports team, the Venite Falcons, emerged victorious at the 2026 Regional Inter-Collegiate Games. Supported by a roaring student crowd in the newly completed multi-purpose campus stadium, the Falcons secured a dramatic 2-1 victory in extra time.",
    image: "https://picsum.photos/seed/soccer/600/400",
    readTime: "5 min read"
  }
];
