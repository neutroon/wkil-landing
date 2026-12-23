import type { CSSProperties, ReactNode } from "react";
import type { LandingCopy, LandingTeamSamples } from "@/types/landing";
import { TeamCharacter } from "./TeamCharacter";
import { memberHue } from "./team-hues";

/** An example of what the member hands back. Decorative: the role says it in words. */
function sampleOf(key: string, samples: LandingTeamSamples): ReactNode {
  switch (key) {
    case "support":
      return (
        <>
          <p className="bubble bubble-customer">{samples.ask}</p>
          <p className="bubble bubble-team">{samples.answer}</p>
        </>
      );
    case "whatsapp":
      return (
        <div className="bubble bubble-team">
          <p>{samples.order}</p>
          <div className="reply-buttons">
            <span className="reply-button-pressed">{samples.confirm}</span>
            <span>{samples.cancel}</span>
          </div>
        </div>
      );
    case "content":
      return (
        <div className="sample-post">
          <svg aria-hidden="true" preserveAspectRatio="xMidYMid slice" viewBox="0 0 240 96">
            <rect className="post-sky" height="96" width="240" />
            <path className="post-jacket" d="M101 20 86 28 72 74l16 5 6-18v35h52V61l6 18 16-5-14-46-15-8-13 9z" />
            <path className="post-zip" d="M120 29v67" />
            <circle className="post-snow" cx="34" cy="26" r="4" />
            <circle className="post-snow" cx="54" cy="66" r="3" />
            <circle className="post-snow" cx="196" cy="22" r="3" />
            <circle className="post-snow" cx="212" cy="62" r="4" />
          </svg>
          <p>{samples.post}</p>
          <span>{samples.postTime}</span>
        </div>
      );
    case "knowledge":
      return (
        <ul className="sample-sources">
          {samples.sources.map((source) => (
            <li key={source}>
              <bdi>{source}</bdi>
            </li>
          ))}
        </ul>
      );
    case "reports":
      return (
        <div className="sample-report">
          <p>
            <strong>{samples.total}</strong> {samples.totalLabel}
          </p>
          <span className="sample-bar">
            <i style={{ inlineSize: `${(Number(samples.answered) / Number(samples.total)) * 100}%` }} />
          </span>
          <p>
            <strong>{samples.answered}</strong> {samples.answeredLabel}
          </p>
        </div>
      );
    default:
      return null;
  }
}

export function LandingTeam({ team }: { team: LandingCopy["team"] }) {
  return (
    <section className="section section-surface" id="benefits">
      <div className="shell">
        <h2 className="section-title">{team.title}</h2>
        <p className="section-text">{team.intro}</p>

        <ul aria-label={team.title} className="team-grid" tabIndex={0}>
          {team.members.map((member) => {
            const sample = sampleOf(member.key, team.samples);

            return (
              <li
                className={`team-tile team-tile-${member.key}`}
                key={member.key}
                style={{ "--member-hue": memberHue(member.key) } as CSSProperties}
              >
                <TeamCharacter member={member.key} />
                <div className="team-tile-text">
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                  <p className="team-spares">
                    <span>{team.sparesLabel}</span> {member.spares}
                  </p>
                </div>
                {sample ? (
                  <div aria-hidden="true" className="team-sample">
                    {sample}
                  </div>
                ) : null}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
