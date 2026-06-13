type ExerciseImageProps = {
  src: string;
  alt: string;
};

export default function ExerciseImage({ src, alt }: ExerciseImageProps) {
  return <img className="exercise-image" src={src} alt={alt} />;
}
