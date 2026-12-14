import { useState } from "react";
import {
  ShieldCheck,
  MessagesSquare,
  ScanEye,
  Activity,
  Workflow,
  ArrowUpRight,
  ChevronDown,
  Award,
} from "lucide-react";
import { projects } from "../data/projects";
import { credentials } from "../data/credentials";
import { Card, Filter, Tags } from "../components/Common";
function Diagram({ id }: { id: number }) {
  const Icon =
    [ShieldCheck, MessagesSquare, ScanEye, Activity, Workflow][id] ?? Workflow;
  return (
    <svg
      viewBox="0 0 360 130"
      className="diagram"
      aria-hidden="true"
      style={{
        color:
          ["#65bdff", "#62e4d6", "#aeafff", "#fead5e", "#79e2fa"][id] ??
          "#65bdff",
      }}
    >
      {[0, 1].map((i) => (
        <g key={i} transform={i ? "translate(360 130) rotate(180)" : ""}>
          {[0, 1, 2, 3, 4].map((j) => (
            <g
              key={j}
              transform={`translate(${(j * 19 + id * 13) % 54} ${17 + j * 24})`}
            >
              <path
                d={`M0 0h${30 + j * 5}L93 ${(2 - j) * 16}H130`}
                fill="none"
                stroke="currentColor"
                opacity=".45"
              />
              <circle r="3" fill="currentColor" />
            </g>
          ))}
        </g>
      ))}
      {[60, 49, 39].map((r) => (
        <circle
          key={r}
          cx="180"
          cy="65"
          r={r}
          fill="#0c1932"
          stroke="currentColor"
          strokeOpacity={r === 39 ? 1 : 0.3}
        />
      ))}
      <Icon x={159} y={44} width={42} height={42} strokeWidth={1.5} />
    </svg>
  );
}
export function Projects() {
  const [filter, set] = useState("All");
  return (
    <section id="projects">
      <h2>Featured projects</h2>
      <Filter
        options={["Cloud", "DevOps", "AI", "Security"]}
        value={filter}
        set={set}
      />
      <div
        className="projects grid gap-5 md:grid-cols-2 lg:grid-cols-6"
        key={filter}
      >
        {projects.map(
          (p, i) =>
            (filter === "All" || p.filters.includes(filter)) && (
              <Card
                key={p.title}
                cls={
                  filter === "All" && i > 1 ? "lg:col-span-2" : "lg:col-span-3"
                }
                i={i}
              >
                <Diagram id={i} />
                <small>{p.category}</small>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <Tags list={p.stack} />
                <details>
                  <summary>
                    Case study <ChevronDown />
                  </summary>
                  <h4>Problem</h4>
                  <p>{p.problem}</p>
                  <h4>My contribution</h4>
                  <p>{p.work}</p>
                </details>
                <div className="flex gap-4 flex-wrap">
                  {[
                    ["GitHub", p.github],
                    ["Live demo", p.demo],
                    ["AWS Builder Center", p.article],
                  ].map(
                    ([label, url]) =>
                      url && (
                        <a className="external" key={url} href={url}>
                          {label}
                          <ArrowUpRight size={16} />
                        </a>
                      ),
                  )}
                </div>
              </Card>
            ),
        )}
      </div>
    </section>
  );
}
export function Credentials() {
  const [filter, set] = useState("All");
  return (
    <section id="credentials">
      <h2>Credentials & training</h2>
      <Filter
        options={credentials.map((c) => c.provider)}
        value={filter}
        set={set}
      />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4" key={filter}>
        {credentials
          .filter((c) => filter === "All" || c.provider === filter)
          .map((c, i) => (
            <Card key={c.title} i={i}>
              {c.image ? (
                <img width="64" src={c.image} alt={c.title} loading="lazy" />
              ) : (
                <Award className={c.provider === "AWS" ? "aws" : ""} />
              )}
              <small>{c.provider}</small>
              <h3>{c.title}</h3>
              <p>{c.type}</p>
              {c.url && (
                <a className="external" href={c.url}>
                  Verify credential <ArrowUpRight />
                </a>
              )}
            </Card>
          ))}
      </div>
    </section>
  );
}
