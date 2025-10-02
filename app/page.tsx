import { CalculatorChat } from "./components/calculator-chat";
import { FeaturesSectionWithCardGradient } from "@/components/ui/feature-section-with-card-gradient";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-[#1b1b1b] flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Dot pattern background */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(#94a3b8 1.2px, transparent 0)",
            backgroundSize: "20px 20px",
          }}
        />
      </div>

      <main className="relative w-full z-10 max-w-6xl mx-auto pt-8">
        <div className="mb-16 mt-16 text-center animate-fade-in">
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">FounderScope</h1>
          <p className="text-gray-300 text-xl mb-3">AI-Powered Market Intelligence for Startup Founders</p>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto leading-relaxed">
            Discover hidden opportunities, outmaneuver competitors, and accelerate growth with AI-powered market intelligence that delivers actionable insights in real-time
          </p>
        </div>

        <div className="animate-fade-in">
          <CalculatorChat />
        </div>

        {/* Feature Sections */}
        <div className="mt-28 space-y-16">
          {/* FounderScope Capabilities */}
          <section className="animate-fade-in">
              <h2 className="text-3xl font-bold text-white mb-4 text-center">FounderScope Capabilities</h2>
              <p className="text-gray-400 text-xl max-w-2xl mx-auto text-center">
                AI-powered market intelligence platform providing real-time insights for startup success
              </p>

            <FeaturesSectionWithCardGradient />
          </section>

          {/* How It Works Section */}
          <section className="animate-fade-in">
            <div className="text-center mt-8 mb-4">
              <h2 className="text-3xl font-bold text-white mb-4">How It Works</h2>
              <p className="text-gray-400 text-sm max-w-2xl mx-auto">
                Simple, powerful, and intelligent market research in <span className="font-semibold text-white">three easy steps</span>
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-blue-500/20 border border-blue-400/30 rounded-full flex items-center justify-center text-blue-400 font-semibold">1</div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Ask Your Question</h3>
                    <p className="text-gray-300 leading-relaxed">
                      Simply describe your market research needs in natural language. Our AI understands context and intent.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-purple-500/20 border border-purple-400/30 rounded-full flex items-center justify-center text-purple-400 font-semibold">2</div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">AI Analysis</h3>
                    <p className="text-gray-300 leading-relaxed">
                      Multiple AI agents work together to research, analyze, and synthesize comprehensive market intelligence.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-green-500/20 border border-green-400/30 rounded-full flex items-center justify-center text-green-400 font-semibold">3</div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">Comprehensive Report</h3>
                    <p className="text-gray-300 leading-relaxed">
                      Receive structured insights, actionable recommendations, and detailed analysis in an easy-to-understand format.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Social Proof Section */}
          <section className="animate-fade-in">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white mb-8">Trusted Insights</h2>
              <div className="bg-gradient-to-b dark:from-neutral-900 from-neutral-100 dark:to-neutral-950 to-white opacity-90 rounded-xl p-8 max-w-2xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                  <div>
                    <div className="text-2xl font-bold text-white mb-1">10,000+</div>
                    <div className="text-gray-400 text-sm">Reports Generated</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white mb-1">Real-Time</div>
                    <div className="text-gray-400 text-sm">Data Sources</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white mb-1">AI-Powered</div>
                    <div className="text-gray-400 text-sm">Analysis Engine</div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-16 text-center text-sm text-gray-400 border-t border-gray-600/30 pt-8">
          <p className="mb-2">Built with Next.js and FounderScope</p>
          <p className="text-xs text-gray-500">
            AI-powered market intelligence platform for startup founders
          </p>
        </div>
      </main>
    </div>
  );
}
