import { motion } from 'framer-motion';

function SafetyRules({ onAccept }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-lg shadow-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
      >
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">
          Veiligheidsregels
        </h2>
        
        <div className="space-y-4 mb-8">
          <div className="flex items-start gap-3">
            <span className="text-2xl">✅</span>
            <p className="text-lg text-gray-700">
              Wat je deelt blijft hier
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-2xl">✅</span>
            <p className="text-lg text-gray-700">
              Overslaan mag altijd
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-2xl">✅</span>
            <p className="text-lg text-gray-700">
              Er zijn geen foute antwoorden
            </p>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-2xl">✅</span>
            <p className="text-lg text-gray-700">
              Niemand oordeelt
            </p>
          </div>
        </div>

        <button
          onClick={onAccept}
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xl font-bold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
        >
          Ik begrijp het
        </button>
      </motion.div>
    </div>
  );
}

export default SafetyRules;

