import { useRef, useEffect, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import {
  Cloud,
  Network,
  Boxes,
  Code,
  Database,
  Bot,
  ChevronDown,
  GraduationCap,
  Users,
  Medal,
} from "lucide-react";
import {
  profile as p,
  stats,
  impact,
  roles,
  education,
  showGrades,
  skills,
  experience,
  events,
  awards,
} from "../data/profile";
import { Card, Tags } from "../components/Common";
function Count({ n }: { n: number }) {
  const ref = useRef(null),
    visible = useInView(ref, { once: true }),
    reduce = useReducedMotion(),
    [value, set] = useState(n);
  useEffect(() => {
    if (!visible || reduce) return;
    let frame = 0;
    const start = performance.now();
    function tick(time: number) {
      const f = Math.min(1, Math.max(0, (time - start) / 800));
      set(Math.round(f * n));
      if (f < 1) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [visible, reduce, n]);
  return <span ref={ref}>{value}</span>;
}
export function About() {
  return (
    <section id="about">
      <h2>About me</h2>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="bio">
          {p.photo && (
            <img src={p.photo} alt={p.name} loading="lazy" width="120" />
          )}
          {p.about.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <div className="grid gap-3 grid-cols-2">
          {roles.slice(0, 2).map(([title], i) => (
            <Card key={title} i={i}>
              {i ? <Network /> : <Cloud className="aws" />}
              <h3>{title}</h3>
            </Card>
          ))}
          {stats.map(([n, t, prefix]) => (
            <Card
              key={t}
              cls={n === 2 ? "col-span-2 flex gap-5 items-center" : ""}
            >
              <strong>
                {prefix}
                <Count n={n} />
                {n === 2 && "nd"}
              </strong>
              <p>{t}</p>
            </Card>
          ))}
        </div>
      </div>
      <h2>Technical skills</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skills.map(([title, list], i) => {
          const Icon = [Cloud, Boxes, Network, Code, Bot, Database][i];
          return (
            <Card key={title} i={i}>
              <details>
                <summary>
                  <Icon />
                  <h3>{title}</h3>
                  <ChevronDown />
                </summary>
                <Tags list={list} />
              </details>
            </Card>
          );
        })}
      </div>
      <h2>Education</h2>
      <div className="timeline">
        {education.map((e) => (
          <Card key={e.place}>
            <small>{e.date}</small>
            <h3>{e.place}</h3>
            <p>{e.course}</p>
            <p className="flex gap-2 items-center">
              <GraduationCap />
              {p.location.split(", India")[0]} {showGrades && e.grade}
            </p>
          </Card>
        ))}
      </div>
    </section>
  );
}
export function Experience() {
  return (
    <section id="experience">
      <h2>Internship experience</h2>
      <div className="timeline">
        {experience.map(([place, role, date, text, tags], i) => (
          <Card key={role} i={i}>
            <details open={i === 0}>
              <summary>
                <div>
                  <small>{date}</small>
                  <h3>{role}</h3>
                  <p>{place}</p>
                </div>
                <ChevronDown />
              </summary>
              <p>{text}</p>
              <Tags list={tags} />
            </details>
          </Card>
        ))}
      </div>
    </section>
  );
}
export function Leadership() {
  return (
    <section id="leadership">
      <h2>Leadership & community</h2>
      <div className="impact grid gap-5 sm:grid-cols-3">
        {impact.map(([n, t]) => (
          <div key={t}>
            <strong>{n}</strong>
            <p>{t}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {roles.map(([title, place, date, text], i) => (
          <Card key={title} i={i}>
            {i === 0 ? (
              <Cloud className="aws" />
            ) : i === 1 ? (
              <Network />
            ) : (
              <Users />
            )}
            <h3>{title}</h3>
            <small>
              {place} {date}
            </small>
            <p>{text}</p>
          </Card>
        ))}
      </div>
      {events.length > 0 && (
        <div className="grid gap-4 md:grid-cols-2 mt-5">
          {events.map((e) => (
            <img loading="lazy" key={e.src} {...e} />
          ))}
        </div>
      )}
    </section>
  );
}
export function Awards() {
  return (
    <section>
      <h2>Awards & achievements</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {awards.map(([t, s, y], i) => (
          <Card key={t} i={i} cls="flex gap-4 items-center">
            <Medal />
            <div>
              <h3>{t}</h3>
              <p>
                {s} {y}
              </p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
