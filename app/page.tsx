import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black overflow-hidden relative">
      {/* Animated background effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1a1a1a_1px,transparent_1px),linear-gradient(to_bottom,#1a1a1a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>

      {/* Main content */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
        {/* Logo */}
        <div className="mb-12 relative">
          <div className="relative">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-cyan-500/20 blur-2xl rounded-full animate-pulse"></div>
            
            {/* Logo */}
            <div className="relative">
              <Image
                src="/gama-logo.png"
                alt="Gama Drones Logo"
                width={300}
                height={300}
                priority
                className="relative z-10 drop-shadow-2xl"
              />
            </div>
          </div>
        </div>

        {/* Development message with Shimmer Animation */}
        <div className="masking-container ">
          <h1 className="masked-text">
            Under development
          </h1>
        </div>
      </main>
    </div>
  );
}
