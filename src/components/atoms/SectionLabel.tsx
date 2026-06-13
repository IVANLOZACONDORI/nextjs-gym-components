type SectionLabelProps = {
  text: string;
};

export default function SectionLabel({ text }: SectionLabelProps) {
  return <span className="section-label">{text}</span>;
}
