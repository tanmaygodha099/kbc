// Fixed, decorative quiz-show stage behind every screen.
export default function Stage() {
  return (
    <div className="stage" aria-hidden="true">
      <div className="stage__stars" />
      <div className="stage__beams" />
      <div className="stage__beams stage__beams--rev" />
      <div className="stage__spot" />
      <div className="stage__floor" />
    </div>
  );
}
