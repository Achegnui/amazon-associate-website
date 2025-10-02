import { Info, ExternalLink, ShieldCheck, Circle as HelpCircle } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h1 className="text-4xl font-bold text-[#232F3E] mb-8">Settings</h1>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-gray-700 uppercase tracking-wide mb-4">
          About
        </h2>
        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="flex items-start space-x-4">
            <Info className="text-gray-600 flex-shrink-0" size={24} />
            <div>
              <h3 className="font-semibold text-[#232F3E] text-lg mb-2">
                Amazon Associates App
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Browse and discover products through Amazon affiliate links
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-gray-700 uppercase tracking-wide mb-4">
          Amazon Associates
        </h2>
        <div className="space-y-3">
          <a
            href="https://affiliate-program.amazon.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow group"
          >
            <div className="flex items-center space-x-3">
              <ExternalLink className="text-[#FF9900]" size={20} />
              <span className="font-medium text-[#232F3E]">
                Amazon Associates Program
              </span>
            </div>
            <ExternalLink className="text-gray-400 group-hover:text-[#FF9900] transition-colors" size={16} />
          </a>

          <a
            href="https://affiliate-program.amazon.com/help/operating"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow group"
          >
            <div className="flex items-center space-x-3">
              <ShieldCheck className="text-[#FF9900]" size={20} />
              <span className="font-medium text-[#232F3E]">Operating Agreement</span>
            </div>
            <ExternalLink className="text-gray-400 group-hover:text-[#FF9900] transition-colors" size={16} />
          </a>

          <a
            href="https://affiliate-program.amazon.com/help"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow group"
          >
            <div className="flex items-center space-x-3">
              <HelpCircle className="text-[#FF9900]" size={20} />
              <span className="font-medium text-[#232F3E]">Help & Support</span>
            </div>
            <ExternalLink className="text-gray-400 group-hover:text-[#FF9900] transition-colors" size={16} />
          </a>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold text-gray-700 uppercase tracking-wide mb-4">
          Legal
        </h2>
        <div className="bg-white rounded-xl p-6 shadow-md">
          <div className="bg-amber-50 border-l-4 border-[#FF9900] p-4 rounded-lg">
            <h3 className="font-semibold text-[#232F3E] mb-2">
              Affiliate Disclosure
            </h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              This app contains affiliate links to Amazon products. As an Amazon
              Associate, we earn from qualifying purchases at no additional cost to
              you.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
