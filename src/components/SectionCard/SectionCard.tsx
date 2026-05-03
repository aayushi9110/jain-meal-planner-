import { type ReactNode } from "react";
import "./SectionCard.css";

interface SectionCardProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  right?: ReactNode;
}

function SectionCard({ title, subtitle, children, right }: SectionCardProps) {
  return (
    <section className="section-card">
      <div className="section-card-head">
        <div>
          <h3>{title}</h3>
          {subtitle ? <p>{subtitle}</p> : null}
        </div>
        {right}
      </div>
      {children}
    </section>
  );
}

export default SectionCard;
