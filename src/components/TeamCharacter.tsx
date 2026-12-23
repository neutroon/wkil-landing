import type { CSSProperties, ReactNode } from "react";
import { BUBBLE, BUBBLE_INNER } from "./bubble-shape";
import { memberHue } from "./team-hues";

interface TeamCharacterProps {
  className?: string;
  member: string;
}

/** LookAround moves this group so the eyes follow the visitor. */
function Eyes({ children }: { children: ReactNode }) {
  return (
    <g className="eyes" data-eyes="">
      {children}
    </g>
  );
}

/** What sets each member apart, drawn over the same و from the logo. */
function Face({ member }: { member: string }) {
  switch (member) {
    case "whatsapp":
      // Winks, like the Wkil mark
      return (
        <Eyes>
          <circle className="character-eye" cx="42.5" cy="47" r="4.9" />
          <path className="character-line" d="M51.4 48.6Q56.5 42.6 61.6 48.6" />
        </Eyes>
      );
    case "content":
      // Looks up, thinking of the next post
      return (
        <Eyes>
          <circle className="character-eye" cx="45" cy="41.5" r="4.9" />
          <circle className="character-eye" cx="59" cy="41.5" r="4.9" />
        </Eyes>
      );
    case "knowledge":
      // Reading glasses
      return (
        <>
          <circle className="character-line" cx="40.5" cy="47" r="8" />
          <circle className="character-line" cx="58.5" cy="47" r="8" />
          <Eyes>
            <circle className="character-eye" cx="40.5" cy="47" r="3.6" />
            <circle className="character-eye" cx="58.5" cy="47" r="3.6" />
          </Eyes>
        </>
      );
    case "reports":
      // Eyes down on the numbers
      return (
        <Eyes>
          <circle className="character-eye" cx="41" cy="53" r="4.9" />
          <circle className="character-eye" cx="55" cy="53" r="4.9" />
        </Eyes>
      );
    case "custom":
      return <path className="character-line" d="M49.5 37.5v19M40 47h19" />;
    default:
      return (
        <Eyes>
          <circle className="character-eye" cx="42.5" cy="47" r="4.9" />
          <circle className="character-eye" cx="56.5" cy="47" r="4.9" />
        </Eyes>
      );
  }
}

/** A team member: the و from the logo with its own colour and face. Decorative. */
export function TeamCharacter({ className = "", member }: TeamCharacterProps) {
  return (
    <svg
      aria-hidden="true"
      className={`character character-${member} ${className}`}
      focusable="false"
      style={{ "--member-hue": memberHue(member) } as CSSProperties}
      viewBox="14 6 74 82"
    >
      <path className="character-body" d={BUBBLE} />
      <path className="character-face" d={BUBBLE_INNER} />
      <Face member={member} />
      {member === "support" ? (
        <g className="character-headset">
          <path d="M22 45C20 21 40 9 54 12C70 14 80 27 80.500 45" />
          <rect height="15" rx="4" width="8" x="17.500" y="40" />
          <rect height="15" rx="4" width="8" x="76" y="40" />
        </g>
      ) : null}
    </svg>
  );
}
