import { useState, useEffect } from 'react';
import { Plus, Trash2, Copy, CheckCircle, BarChart3, LogOut, RefreshCw } from 'lucide-react';
import { generateCodes, getCodesList, deleteCode, getStats } from '../utils/api';
import { AccessCode } from '../types';

interface AdminDashboardProps {
  password: string;
  onLogout: () => void;
}

export default function AdminDashboard({ password, onLogout }: AdminDashboardProps) {
  const [codes, setCodes] = useState<AccessCode[]>([]);
  const [stats, setStats] = useState({ total: 0, used: 0, unused: 0, expired: 0 });
  const [loading, setLoading] = useState(false);
  const [generateCount, setGenerateCount] = useState(1);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    const [codesResult, statsResult] = await Promise.all([
      getCodesList(password),
      getStats(password),
    ]);

    if (codesResult.success) {
      setCodes(codesResult.codes);
    }

    if (statsResult.success) {
      setStats(statsResult.stats);
    }

    setLoading(false);
  };

  const handleGenerate = async () => {
    setLoading(true);
    const result = await generateCodes(password, generateCount);
    if (result.success) {
      await loadData();
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这个激活码吗？')) return;

    setLoading(true);
    const result = await deleteCode(password, id);
    if (result.success) {
      await loadData();
    }
    setLoading(false);
  };

  const handleCopy = (code: string, id: string) => {
    const url = `${window.location.origin}?code=${code}`;
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleString('zh-CN');
  };

  const isExpired = (expiresAt: string | null) => {
    if (!expiresAt) return false;
    return new Date(expiresAt) < new Date();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900">管理员后台</h1>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              退出
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <BarChart3 className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-blue-900">总计</span>
              </div>
              <span className="text-3xl font-bold text-blue-700">{stats.total}</span>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 border border-green-200 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-green-900">已使用</span>
              </div>
              <span className="text-3xl font-bold text-green-700">{stats.used}</span>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <Plus className="w-5 h-5 text-amber-600" />
                <span className="text-sm font-medium text-amber-900">未使用</span>
              </div>
              <span className="text-3xl font-bold text-amber-700">{stats.unused}</span>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-red-100 border border-red-200 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-2">
                <Trash2 className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium text-red-900">已过期</span>
              </div>
              <span className="text-3xl font-bold text-red-700">{stats.expired}</span>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">生成激活码</h2>
            <div className="flex gap-3">
              <input
                type="number"
                min="1"
                max="100"
                value={generateCount}
                onChange={(e) => setGenerateCount(Math.max(1, Math.min(100, parseInt(e.target.value) || 1)))}
                className="w-32 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                disabled={loading}
              />
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-medium hover:from-blue-600 hover:to-blue-700 transition-all disabled:opacity-50"
              >
                <Plus className="w-5 h-5" />
                生成激活码
              </button>
              <button
                onClick={loadData}
                disabled={loading}
                className="flex items-center gap-2 px-6 py-2 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-all disabled:opacity-50"
              >
                <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
                刷新
              </button>
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">激活码列表</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">激活码</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">状态</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">创建时间</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">使用时间</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">过期时间</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {codes.map((code) => (
                    <tr key={code.id} className="border-b border-gray-100 hover:bg-white transition-colors">
                      <td className="py-3 px-4">
                        <code className="bg-gray-100 px-3 py-1 rounded text-sm font-mono">
                          {code.code}
                        </code>
                      </td>
                      <td className="py-3 px-4">
                        {isExpired(code.expires_at) ? (
                          <span className="inline-block px-3 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                            已过期
                          </span>
                        ) : code.is_used ? (
                          <span className="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">
                            已使用
                          </span>
                        ) : (
                          <span className="inline-block px-3 py-1 bg-amber-100 text-amber-700 text-xs font-medium rounded-full">
                            未使用
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {formatDate(code.created_at)}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {formatDate(code.used_at)}
                      </td>
                      <td className="py-3 px-4 text-sm text-gray-600">
                        {formatDate(code.expires_at)}
                      </td>
                      <td className="py-3 px-4">
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleCopy(code.code, code.id)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="复制链接"
                          >
                            {copiedId === code.id ? (
                              <CheckCircle className="w-5 h-5" />
                            ) : (
                              <Copy className="w-5 h-5" />
                            )}
                          </button>
                          <button
                            onClick={() => handleDelete(code.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="删除"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {codes.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  暂无激活码
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
