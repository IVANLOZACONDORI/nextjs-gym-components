type ExerciseDescriptionProps = {
  description: string;
};

export default function ExerciseDescription({ description }: ExerciseDescriptionProps) {
  return <p className="exercise-description">{description}</p>;
}
