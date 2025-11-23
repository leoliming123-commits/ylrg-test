import { useState, useEffect } from 'react';
import { KeyRound, Loader2 } from 'lucide-react';
import { verifyActivationCode } from '../utils/api';
import { getSessionToken, saveActivationCode } from '../utils/sessionManager';

interface ActivationPageProps {
  onVerified: () => void;
}

export default function ActivationPage({ onVerified }: ActivationPageProps) {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const urlCode = urlParams.get('code');
    if (urlCode) {
      setCode(urlCode);
      handleVerify(urlCode);
    }
  }, []);

  const handleVerify = async (codeToVerify?: string) => {
    const verifyCode = codeToVerify || code;
    if (!verifyCode.trim()) {
      setError('请输入激活码');
      return;
    }

    setLoading(true);
    setError('');

    const sessionToken = getSessionToken();
    const result = await verifyActivationCode(verifyCode.trim(), sessionToken);

    if (result.success) {
      saveActivationCode(verifyCode.trim());
      onVerified();
    } else {
      setError(result.error || '验证失败');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center">
            <KeyRound className="w-8 h-8 text-white" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-center text-gray-900 mb-2">
          依恋人格测试
        </h1>
        <p className="text-center text-gray-600 mb-8">
          请输入激活码以开始测试
        </p>

        <div className="space-y-4">
          <div>
            <label htmlFor="code" className="block text-sm font-medium text-gray-700 mb-2">
              激活码
            </label>
            <input
              id="code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              placeholder="XXXX-XXXX-XXXX"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              disabled={loading}
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            onClick={() => handleVerify()}
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-lg font-medium hover:from-blue-600 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                验证中...
              </>
            ) : (
              '开始测试'
            )}
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-500 text-center">
            激活码有效期为首次使用后 24 小时
          </p>
        </div>
      </div>
    </div>
  );
}
