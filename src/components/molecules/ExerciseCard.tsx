import ExerciseImage from "../atoms/ExerciseImage";
import ChevronIcon from "../atoms/ChevronIcon";
import ExerciseTextGroup from "./ExerciseTextGroup";

type ExerciseCardProps = {
  title: string;
  description: string;
  image: string;
};

export default function ExerciseCard({
  title,
  description,
  image,
}: ExerciseCardProps) {
  return (
    <article className="exercise-card">
      <ExerciseImage src={image} alt={title} />
      <ExerciseTextGroup title={title} description={description} />
      <ChevronIcon />
    </article>
  );
}
