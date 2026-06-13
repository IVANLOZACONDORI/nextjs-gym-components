type ExerciseTitleProps = {
  title: string;
};

export default function ExerciseTitle({ title }: ExerciseTitleProps) {
  return <h2 className="exercise-title">{title}</h2>;
}
