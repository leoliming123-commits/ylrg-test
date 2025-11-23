import { Heart, Clock, Shield, ArrowRight } from 'lucide-react';

interface IntroductionPageProps {
  onStart: () => void;
}

export default function IntroductionPage({ onStart }: IntroductionPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-pink-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-rose-500 rounded-3xl flex items-center justify-center">
              <Heart className="w-10 h-10 text-white" />
            </div>
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-4">
            依恋人格测试
          </h1>
          <p className="text-lg text-center text-gray-600 mb-8">
            探索你的依恋模式，理解你在亲密关系中的行为
          </p>

          <div className="space-y-6 mb-10">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-pink-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">测试时长</h3>
                <p className="text-gray-600 text-sm">
                  约 10-15 分钟，共 30 道题目
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center">
                <Shield className="w-6 h-6 text-pink-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">隐私保护</h3>
                <p className="text-gray-600 text-sm">
                  所有答题数据仅在本地处理，不会上传服务器
                </p>
              </div>
            </div>
          </div>

          <div className="bg-pink-50 border border-pink-100 rounded-xl p-6 mb-8">
            <h3 className="font-semibold text-gray-900 mb-3">测试说明</h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-pink-600 mt-0.5">•</span>
                <span>本测试基于成人依恋理论的双维度模型（焦虑维度和回避维度）</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-pink-600 mt-0.5">•</span>
                <span>请根据你在亲密关系中的真实感受作答，而非理想状态</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-pink-600 mt-0.5">•</span>
                <span>使用 1-7 分量表评分（1=非常不同意，7=非常同意）</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-pink-600 mt-0.5">•</span>
                <span>完成后将获得详细的依恋类型分析和改进建议</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-6 mb-8">
            <h3 className="font-semibold text-gray-900 mb-2">四种依恋类型</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div className="bg-white rounded-lg p-3">
                <span className="font-medium text-green-700">安全型</span>
                <p className="text-gray-600 text-xs mt-1">低焦虑、低回避</p>
              </div>
              <div className="bg-white rounded-lg p-3">
                <span className="font-medium text-pink-700">焦虑型</span>
                <p className="text-gray-600 text-xs mt-1">高焦虑、低回避</p>
              </div>
              <div className="bg-white rounded-lg p-3">
                <span className="font-medium text-purple-700">回避型</span>
                <p className="text-gray-600 text-xs mt-1">低焦虑、高回避</p>
              </div>
              <div className="bg-white rounded-lg p-3">
                <span className="font-medium text-red-700">恐惧型</span>
                <p className="text-gray-600 text-xs mt-1">高焦虑、高回避</p>
              </div>
            </div>
          </div>

          <button
            onClick={onStart}
            className="w-full bg-gradient-to-r from-pink-400 to-rose-500 text-white py-4 rounded-xl font-semibold hover:from-pink-500 hover:to-rose-600 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
          >
            开始测试
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
