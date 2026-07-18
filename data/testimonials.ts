export interface Testimonial {
  id: string;
  name: string;
  programme: string;
  year: string;
  quote: string;
  image: string;
  avatarBg: string;
}

export const testimonialsData: Testimonial[] = [
  {
    id: "t-1",
    name: "Amina Yusuf",
    programme: "B.Sc. Software Engineering",
    year: "Class of 2024",
    quote: "Venite University transformed my perspective on technology. The modern laboratories and hands-on coding boot camps gave me the confidence to secure a Full-Stack Engineer role at a top-tier tech firm even before my graduation. The lecturers are true mentors.",
    image: "https://picsum.photos/seed/amina/150/150",
    avatarBg: "bg-blue-600 text-white"
  },
  {
    id: "t-2",
    name: "Emeka Okafor",
    programme: "Bachelor of Laws (LL.B.)",
    year: "Class of 2023",
    quote: "The moot court sessions and legal internship programs at Venite were world-class. Transitioning into the Law School was incredibly smooth because our professors did not just teach us black-letter law; they trained us in analytical rigor, advocacy, and critical reasoning.",
    image: "https://picsum.photos/seed/emeka/150/150",
    avatarBg: "bg-amber-500 text-white"
  },
  {
    id: "t-3",
    name: "Sarah Jenkins",
    programme: "Bachelor of Nursing Science (B.N.Sc.)",
    year: "Class of 2025",
    quote: "The state-of-the-art simulation labs at the Faculty of Basic Medical Sciences are unmatched. We practiced on intelligent clinical mannequins before ever stepping foot in the hospital wards. I felt fully prepared, empathetic, and competent when clinical rotations began.",
    image: "https://picsum.photos/seed/sarah/150/150",
    avatarBg: "bg-emerald-600 text-white"
  },
  {
    id: "t-4",
    name: "David Adeleke",
    programme: "Master of Business Administration (MBA)",
    year: "Class of 2022",
    quote: "As an entrepreneur, the executive MBA at Venite University was a game-changer. The curriculum is deeply practical, focusing on international business expansion and venture capital strategies. The networking opportunities with guest industry executives alone were worth the tuition.",
    image: "https://picsum.photos/seed/david/150/150",
    avatarBg: "bg-purple-600 text-white"
  }
];
