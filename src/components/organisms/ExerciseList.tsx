import SectionLabel from "../atoms/SectionLabel";
import ExerciseCard from "../molecules/ExerciseCard";
import { exercises } from "@/data/exercises";

export default function ExerciseList() {
  return (
    <section className="exercise-section">
      <SectionLabel text="info" />

      <h1 className="main-title">Exercícios</h1>

      <div className="exercise-list">
        {exercises.map((exercise) => (
          <ExerciseCard
            key={exercise.id}
            title={exercise.title}
            description={exercise.description}
            image={exercise.image}
          />
        ))}
      </div>
    </section>
  );
}
