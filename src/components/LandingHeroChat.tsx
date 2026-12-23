import type { LandingCopy, LandingTeamMember } from "@/types/landing";
import { TeamCharacter } from "./TeamCharacter";

interface LandingHeroChatProps {
  chat: LandingCopy["heroChat"];
  exampleTag: string;
  members: LandingTeamMember[];
}

/**
 * One night at a store: a customer asks, the team answers, the order is confirmed.
 * The messages arrive once, with CSS only. The figure's label tells the story to
 * assistive tech, so the pieces are hidden from it.
 */
export function LandingHeroChat({ chat, exampleTag, members }: LandingHeroChatProps) {
  const nameOf = (key: string) =>
    members.find((member) => member.key === key)?.name ?? key;

  return (
    <figure aria-label={chat.ariaLabel} className="hero-chat" role="img">
      <div aria-hidden="true" className="hero-chat-window">
        <div className="hero-chat-head">
          <strong>{chat.store}</strong>
          <span className="example-tag">{exampleTag}</span>
          <span className="hero-chat-time">{chat.time}</span>
        </div>

        <div className="hero-chat-log">
          <p className="bubble bubble-customer">{chat.question}</p>

          <div className="hero-chat-turn">
            <TeamCharacter member="support" />
            <div>
              <span className="hero-chat-name">{nameOf("support")}</span>
              <p className="bubble bubble-team">{chat.reply}</p>
            </div>
          </div>

          <div className="hero-chat-turn">
            <TeamCharacter member="whatsapp" />
            <div>
              <span className="hero-chat-name">{nameOf("whatsapp")}</span>
              <div className="bubble bubble-team">
                <p>{chat.order}</p>
                <div className="reply-buttons">
                  <span className="reply-button-pressed">{chat.confirm}</span>
                  <span>{chat.cancel}</span>
                </div>
              </div>
            </div>
          </div>

          <p className="bubble bubble-customer">{chat.confirm}</p>
          <p className="bubble bubble-team bubble-done">{chat.thanks}</p>
        </div>
      </div>
    </figure>
  );
}
