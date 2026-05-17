import { useState } from "react";

export default function App() {
  const [page, setPage] = useState(0);

  const roastLines = [
    "students preparing for NEET, NTA preparing side quests 💀",
    "bro who approved this system 😭",
    "every notification from NTA feels like a horror game jumpscare 💀",
    "NTA runs on confusion, vibes and panic 😭",
    "this exam has more plot twists than Netflix 💀",
    "stable decision-making not found 😭",
  ];

  return (
    <div className="min-h-screen w-full bg-black text-white overflow-hidden relative flex items-center justify-center px-4 sm:px-6">

      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-red-500/20 blur-3xl rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-purple-500/20 blur-3xl rounded-full"></div>

      {/* PAGE 1 */}
      {page === 0 && (
        <div className="text-center z-10 animate-pulse">

          <p className="uppercase tracking-[6px] sm:tracking-[8px] text-red-400 text-xs sm:text-sm mb-6">
            Confidential Research Files
          </p>

          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black leading-tight text-red-500">
            CLASSIFIED <br /> NTA FILES 💀
          </h1>

          <p className="mt-8 text-gray-400 text-base sm:text-xl">
            Access granted by Agent Meghu 😭
          </p>

          <button
            onClick={() => setPage(1)}
            className="mt-12 bg-red-500 hover:bg-red-600 px-8 py-4 sm:px-10 sm:py-5 rounded-full text-lg sm:text-xl font-bold transition-all duration-300 hover:scale-110 shadow-2xl"
          >
            Access Files 🚨
          </button>

        </div>
      )}

      {/* PAGE 2 */}
      {page === 1 && (
        <div className="max-w-5xl mx-auto text-center z-10 py-10">

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-pink-400 mb-14">
            Meghu's Professional NTA Review 😭
          </h1>

          <div className="grid md:grid-cols-2 gap-6 sm:gap-8">

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-8 hover:scale-105 transition-all duration-300">
              <p className="text-lg sm:text-xl md:text-2xl">
                "Ordered one exam. Received emotional damage for free 😭"
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-8 hover:scale-105 transition-all duration-300">
              <p className="text-lg sm:text-xl md:text-2xl">
                "Every notice feels like a Netflix plot twist 💀"
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-8 hover:scale-105 transition-all duration-300">
              <p className="text-lg sm:text-xl md:text-2xl">
                "Students studying biology, NTA studying chaos engineering 😭"
              </p>
            </div>

            <div className="bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-8 hover:scale-105 transition-all duration-300">
              <p className="text-lg sm:text-xl md:text-2xl">
                "Stable decision-making not found 💀"
              </p>
            </div>

          </div>

          <button
            onClick={() => setPage(2)}
            className="mt-14 bg-pink-500 hover:bg-pink-600 px-8 py-4 sm:px-10 sm:py-5 rounded-full text-lg sm:text-xl font-bold transition-all duration-300 hover:scale-110"
          >
            Continue Investigation 🔍
          </button>

        </div>
      )}

      {/* PAGE 3 */}
      {page === 2 && (
        <div className="max-w-5xl mx-auto text-center z-10 py-10">

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black text-yellow-300 mb-14">
            Meghu Roast Mode 🎤🔥
          </h1>

          <div className="space-y-6 sm:space-y-8">

            {roastLines.map((line, index) => (
              <div
                key={index}
                className="bg-gradient-to-r from-red-500/10 to-purple-500/10 border border-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-8 hover:scale-105 transition-all duration-300"
              >
                <p className="text-lg sm:text-xl md:text-2xl font-semibold">
                  Meghu: "{line}"
                </p>
              </div>
            ))}

          </div>

          <button
            onClick={() => setPage(3)}
            className="mt-14 bg-yellow-400 text-black hover:bg-yellow-300 px-8 py-4 sm:px-10 sm:py-5 rounded-full text-lg sm:text-xl font-bold transition-all duration-300 hover:scale-110"
          >
            Final Boss Fight ⚔️
          </button>

        </div>
      )}

   {/* PAGE 4 */}
{page === 3 && (
  <div className="text-center z-10 max-w-5xl mx-auto py-10">

    <p className="uppercase tracking-[6px] sm:tracking-[8px] text-red-400 text-xs sm:text-sm mb-6">
      FINAL BOSS DETECTED
    </p>

    <h1 className="text-5xl sm:text-6xl md:text-9xl font-black text-red-500 animate-pulse">
      NTA 💀
    </h1>

    <div className="mt-10">

      <p className="text-gray-400 text-xl sm:text-2xl">
        Player:
      </p>

      <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-purple-400 mt-4">
        Meghu 😭✨
      </h2>

    </div>

    {/* BOSS HEALTH */}
    <div className="mt-12 max-w-xl mx-auto">

      <div className="w-full h-6 sm:h-8 bg-white/10 rounded-full overflow-hidden">
        <div className="h-6 sm:h-8 bg-red-500 w-full animate-pulse"></div>
      </div>

      <p className="mt-4 text-gray-400 text-sm sm:text-base">
        NTA HP: ██████████
      </p>

    </div>

    {/* FIGHT LOGS */}
    <div className="mt-16 space-y-6 text-left">

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
        <p className="text-lg sm:text-xl">
          💀 NTA used:
          <span className="text-red-400 font-bold">
            {" "}Unexpected Re-NEET Attack
          </span>
        </p>

        <p className="mt-2 text-gray-400">
          Students received emotional damage 😭
        </p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
        <p className="text-lg sm:text-xl">
          😭 Meghu used:
          <span className="text-purple-400 font-bold">
            {" "}Sleep Deprivation Resistance
          </span>
        </p>

        <p className="mt-2 text-gray-400">
          Attack survived somehow 💀
        </p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
        <p className="text-lg sm:text-xl">
          💀 NTA used:
          <span className="text-red-400 font-bold">
            {" "}Random Official Notice
          </span>
        </p>

        <p className="mt-2 text-gray-400">
          Confusion levels increased by 900% 😭
        </p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
        <p className="text-lg sm:text-xl">
          ✨ Meghu used:
          <span className="text-yellow-300 font-bold">
            {" "}Professional Lock-In Mode
          </span>
        </p>

        <p className="mt-2 text-gray-400">
          NTA effectiveness reduced dramatically 💀
        </p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl">
        <p className="text-lg sm:text-xl">
          😭 Meghu activated:
          <span className="text-pink-400 font-bold">
            {" "}Main Character Energy
          </span>
        </p>

        <p className="mt-2 text-gray-400">
          Critical damage dealt to NTA 💥
        </p>
      </div>

    </div>

    {/* FINAL BUTTON */}
    <button
      onClick={() => setPage(4)}
      className="mt-14 bg-red-500 hover:bg-red-600 px-8 py-4 sm:px-12 sm:py-5 rounded-full text-lg sm:text-2xl font-black transition-all duration-300 hover:scale-110 shadow-2xl"
    >
      FINISH THE BOSS 😭
    </button>

  </div>
)}

      {/* PAGE 5 */}
      {page === 4 && (
        <div className="text-center max-w-4xl mx-auto z-10 py-10">

          <p className="uppercase tracking-[6px] sm:tracking-[8px] text-gray-400 text-xs sm:text-sm mb-6">
            Final Verdict
          </p>

          <h1 className="text-4xl sm:text-6xl md:text-8xl font-black leading-tight bg-gradient-to-r from-red-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
            Critical Damage <br /> Dealt To NTA 💀
          </h1>

          <p className="mt-10 text-lg sm:text-2xl text-gray-300 leading-relaxed">
            Despite the chaos...
            <br />
            future doctor storyline continues ✨
          </p>

          <div className="mt-14 bg-white/5 border border-white/10 backdrop-blur-xl rounded-3xl p-6 sm:p-10">

            <p className="text-2xl sm:text-3xl font-bold text-gray-100">
              "NTA is a social experiment 😭"
            </p>

            <p className="mt-6 text-gray-400 text-sm sm:text-lg">
              — Meghu, emotionally exhausted citizen 💀
            </p>

          </div>

          <button
            onClick={() => setPage(0)}
            className="mt-14 bg-purple-500 hover:bg-purple-600 px-8 py-4 sm:px-10 sm:py-5 rounded-full text-lg sm:text-xl font-bold transition-all duration-300 hover:scale-110"
          >
            Restart Chaos 🔁
          </button>

        </div>
      )}
    </div>
  );
}