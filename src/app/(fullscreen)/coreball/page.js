export const metadata = {
  title: "Coreball Game - Play Fullscreen | Coreball Games",
  description:
    "Play Coreball game in fullscreen mode. Test your precision and reflexes in this addictive arcade game.",
  alternates: {
    canonical: "https://coreball.cc/coreball",
  },
};

export default function CoreballFullscreen() {
  return (
    <div className="fixed inset-0 w-full h-full bg-black">
      <iframe
        src="https://www.monkey-type.org/games/coreballiframe"
        className="w-full h-full border-0"
        title="Coreball Game"
        allowFullScreen
      />
    </div>
  );
}
