"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const [isLiked, setIsLiked] = useState(false);

  const featuredGames = [
    {
      title: "Snow Rider 3D",
      slug: "snow-rider-3d",
      description: "Race down snowy slopes and dodge obstacles",
      image: "/images/games/snow-rider.jpg",
    },
    {
      title: "Slope Game",
      slug: "slope",
      description: "Control the ball down the endless slope",
      image: "/images/games/slope.jpg",
    },
    {
      title: "Tunnel Rush",
      slug: "tunnel-rush",
      description: "Navigate through the colorful tunnel",
      image: "/images/games/tunnel-rush.jpg",
    },
    {
      title: "Subway Surfers",
      slug: "subway-surfers",
      description: "Run and surf through subway tracks",
      image: "/images/games/subway-surfers.jpg",
    },
  ];

  return (
    <main className="min-h-screen">
      {/* Hero Section - Coreball Game */}
      <section className="relative">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mb-6">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4 drop-shadow-sm">
              Coreball Game
            </h1>
            <p className="text-lg text-gray-600 max-w-4xl mx-auto">
              Ready to test your patience and precision? Coreball is a simple
              yet incredibly addictive arcade game inspired by the classic hit
              "AA." Your mission is simple: attach all the small balls to the
              central rotating core without hitting any of the pins already in
              motion.
            </p>
          </div>

          {/* Game iframe */}
          <div className="max-w-5xl mx-auto mb-8">
            <div
              className="relative bg-white rounded-lg overflow-hidden shadow-2xl border border-gray-200 h-[560px] md:h-auto"
              style={{ paddingBottom: "0", aspectRatio: "auto" }}
            >
              <style jsx>{`
                @media (min-width: 768px) {
                  div {
                    padding-bottom: 56.25% !important;
                  }
                }
              `}</style>
              <iframe
                src="/coreball"
                className="absolute top-0 left-0 w-full h-full border-0"
                title="Coreball Game"
                allowFullScreen
              />
            </div>
            <div className="mt-2 bg-gradient-to-r from-blue-900 to-indigo-900 rounded-lg p-3 md:p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 md:gap-0">
              <div className="flex items-center gap-3 md:gap-4 w-full md:w-auto">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded overflow-hidden flex-shrink-0 relative">
                  <Image
                    src="/images/logo.png"
                    alt="Coreball"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 md:flex-none">
                  <h2 className="text-white font-bold text-base md:text-lg uppercase tracking-wide">
                    Coreball Game
                  </h2>
                  <p className="text-gray-300 text-xs md:text-sm">
                    played 46515 times
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 md:gap-3 w-full md:w-auto">
                <button
                  onClick={() => setIsLiked(!isLiked)}
                  className={`flex items-center justify-center gap-1 md:gap-2 px-3 md:px-4 py-2 rounded transition-all flex-1 md:flex-none ${
                    isLiked
                      ? "bg-blue-500 hover:bg-blue-600 text-white"
                      : "bg-white/10 hover:bg-white/20 text-white"
                  }`}
                >
                  <svg
                    className={`w-4 h-4 md:w-5 md:h-5 transition-colors ${
                      isLiked ? "fill-white" : "fill-current"
                    }`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" />
                  </svg>
                  {/* <span className="font-semibold">3.99K</span> */}
                </button>
                <Link
                  href="/coreball"
                  target="_blank"
                  className="flex items-center justify-center gap-1 md:gap-2 bg-white/10 hover:bg-white/20 text-white px-3 md:px-4 py-2 rounded transition-colors flex-1 md:flex-none"
                >
                  <svg
                    className="w-4 h-4 md:w-5 md:h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                    />
                  </svg>
                  <span className="font-semibold text-sm md:text-base">
                    Fullscreen
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto px-4 pb-12">
        <div className="max-w-5xl mx-auto bg-white opacity-80 rounded-lg shadow-2xl border border-gray-200 p-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">
            Coreball Game Online – Free & Unblocked Skill Challenge
          </h2>
          <div className="space-y-6 text-gray-700">
            <p>
              Welcome to coreball.cc, the best place to enjoy the addictive
              Coreball game online. Whether you're a fan of reflex-based puzzles
              or just looking for a fun and challenging game to pass the time,
              Coreball is the perfect choice to test your precision and reflexes
              in a rotating, fast-paced environment.
            </p>

            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                What is Coreball?
              </h2>
              <p>
                Coreball is an exciting arcade-style game where you take control
                of small pins, aiming to attach them to a central rotating core.
                The game offers a heart-pounding experience as you navigate
                through levels with varying speeds and unexpected rotation
                shifts.
              </p>
              <p className="mt-2">
                The goal is simple: launch all your assigned pins into the Sled
                (Core) without hitting any of the pins already attached.
                Developed to provide hours of fun, this game is perfect for
                those who love precision and high-speed action in a minimalist
                setting.
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Why choose Coreball game?
              </h2>
              <ul className="list-disc list-inside space-y-2">
                <li>
                  <strong>Free to play:</strong> Experience the joy of this
                  classic challenge without any cost!
                </li>
                <li>
                  <strong>Accessible for all ages:</strong> Whether you're a
                  seasoned gamer or just looking for a quick way to unwind,
                  Coreball is perfect for you.
                </li>
                <li>
                  <strong>Highly replayable:</strong> With over 100 levels and
                  increasing difficulty, the fun never ends!
                </li>
                <li>
                  <strong>Competitive spirit:</strong> Challenge your friends to
                  beat your high scores and see who can reach the final level
                  first.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                What awaits you in Coreball?
              </h2>
              <ul className="list-disc list-inside space-y-2">
                <li>
                  <strong>Intuitive controls:</strong> Master the art of timing
                  with ease—just one click or tap is all it takes to play.
                </li>
                <li>
                  <strong>Thrilling challenges:</strong> Conquer a variety of
                  levels, each offering unique rotation speeds and patterns to
                  test your skills.
                </li>
                <li>
                  <strong>Clean design:</strong> Enjoy a distraction-free
                  environment that lets you focus entirely on your timing and
                  score.
                </li>
                <li>
                  <strong>Regular updates:</strong> We strive to keep the
                  experience fresh and exciting for our community of players.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                How to Play Coreball
              </h2>
              <h4 className="text-lg font-semibold text-gray-700 mb-2">
                Play Coreball Online on your browser
              </h4>
              <p className="mb-2">
                Playing Coreball is simple yet challenging on both PC and mobile
                browsers:
              </p>
              <ol className="list-decimal list-inside space-y-2">
                <li>
                  Go to{" "}
                  <a
                    href="https://coreball.cc"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 underline"
                  >
                    https://coreball.cc
                  </a>{" "}
                  to load the game.
                </li>
                <li>
                  Click or tap the screen to launch a pin toward the rotating
                  central ball.
                </li>
                <li>
                  Dodge the pins already attached to the core; hitting one means
                  game over!
                </li>
                <li>
                  The goal is to attach all your pins to move on to the next,
                  more difficult level.
                </li>
              </ol>
              <p className="mt-2">
                With its easy-to-learn controls, players of all ages can enjoy
                the Coreball game. But be warned: while it's easy to pick up,
                it's tough to master. Can you clear all the stages?
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Tips to get a high score in Coreball
              </h2>
              <p className="mb-2">
                Want to improve your skills? Here are some tips to help you
                master Coreball:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>
                  <strong>Plan Ahead:</strong> Keep an eye on the gaps between
                  pins and anticipate the core's rotation speed.
                </li>
                <li>
                  <strong>Find the Rhythm:</strong> Each level has a specific
                  rhythm; once you find it, launching pins becomes much easier.
                </li>
                <li>
                  <strong>Stay Patient:</strong> Don't rush your shots! Waiting
                  for the right opening is better than crashing and starting
                  over.
                </li>
                <li>
                  <strong>Practice Makes Perfect:</strong> The more you play
                  Coreball, the better you'll get at timing your movements and
                  navigating tight spots.
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Play Coreball Unblocked for Free!
              </h2>
              <p>
                We offer the Coreball unblocked version, so you can play
                anytime, anywhere—whether you're at school or on a break at
                work. With its intuitive controls and thrilling gameplay,
                Coreball will keep you entertained for hours.
              </p>
              <p className="mt-2">
                So what are you waiting for? Test your nerves and hit the core
                right now on{" "}
                <a
                  href="https://coreball.cc"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-800 underline"
                >
                  https://coreball.cc
                </a>
                !
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
