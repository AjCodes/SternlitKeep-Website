export type RpgIconName =
  | 'book'
  | 'compass'
  | 'crossed-swords'
  | 'crystal-ball'
  | 'double-team'
  | 'gears'
  | 'help'
  | 'hourglass'
  | 'light-bulb'
  | 'perspective-dice-random'
  | 'player'
  | 'quill-ink'
  | 'scroll-unfurled'
  | 'shield'
  | 'speech-bubbles'
  | 'target-arrows'
  | 'tower'
  | 'trophy';

export function RpgIcon({
  name,
  className = '',
}: {
  name: RpgIconName;
  className?: string;
}) {
  return (
    <span className={`card-icon ${className}`} aria-hidden="true">
      <i className={`ra ra-${name}`} />
    </span>
  );
}
