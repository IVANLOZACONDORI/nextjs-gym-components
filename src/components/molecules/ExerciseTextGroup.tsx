import ExerciseTitle from "../atoms/ExerciseTitle";
import ExerciseDescription from "../atoms/ExerciseDescription";

type ExerciseTextGroupProps = {
  title: string;
  description: string;
};

export default function ExerciseTextGroup({
  title,
  description,
}: ExerciseTextGroupProps) {
  return (
    <div className="exercise-text-group">
      <ExerciseTitle title={title} />
      <ExerciseDescription description={description} />
    </div>
  );
}
