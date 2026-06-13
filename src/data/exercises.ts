export type Exercise = {
  id: number;
  title: string;
  description: string;
  image: string;
};

export const exercises: Exercise[] = [
  {
    id: 1,
    title: "Puxada frontal",
    description: "3 séries x 12 repetições",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 2,
    title: "Remada curvada",
    description: "3 séries x 12 repetições",
    image: "https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 3,
    title: "Remada unilateral",
    description: "3 séries x 12 repetições",
    image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: 4,
    title: "Levantamento terra",
    description: "3 séries x 12 repetições",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=300&q=80",
  },
];
