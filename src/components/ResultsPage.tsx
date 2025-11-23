import { CheckCircle, Heart, AlertCircle, Info } from 'lucide-react';
import { TestResult, AttachmentType } from '../types';

interface ResultsPageProps {
  result: TestResult;
  onRestart: () => void;
}

const typeInfo: Record<AttachmentType, {
  name: string;
  color: string;
  bgColor: string;
  borderColor: string;
  icon: typeof CheckCircle;
  description: string;
  characteristics: string[];
  strengths: string[];
  challenges: string[];
  suggestions: string[];
}> = {
  secure: {
    name: '安全型依恋',
    color: 'text-green-700',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-200',
    icon: CheckCircle,
    description: '你在亲密关系中感到舒适和自信。你能够平衡亲密和独立，既不过度依赖也不回避情感联系。',
    characteristics: [
      '对自己和他人都有积极的看法',
      '能够轻松地与伴侣建立亲密关系',
      '在关系中感到安全和被支持',
      '能够有效沟通情感需求',
    ],
    strengths: [
      '高情感智慧和自我意识',
      '能够建立健康、持久的关系',
      '在冲突中保持冷静和理性',
      '信任他人的能力强',
    ],
    challenges: [
      '可能会低估不安全依恋类型伴侣的情感需求',
      '有时可能显得过于独立而忽视伴侣的需要',
    ],
    suggestions: [
      '继续保持开放和诚实的沟通',
      '帮助不安全型伴侣建立信任',
      '保持情感意识和自我反思',
      '在关系中继续培养相互支持',
    ],
  },
  anxious: {
    name: '焦虑型依恋',
    color: 'text-pink-700',
    bgColor: 'bg-pink-50',
    borderColor: 'border-pink-200',
    icon: Heart,
    description: '你渴望亲密关系但常常担心被拒绝或抛弃。你可能需要频繁的确认和关注来感到安全。',
    characteristics: [
      '对关系高度敏感和投入',
      '经常需要伴侣的确认和保证',
      '害怕被抛弃或不被爱',
      '可能会过度解读伴侣的行为',
    ],
    strengths: [
      '对感情投入且专注',
      '善于表达情感和需求',
      '重视亲密关系',
      '对伴侣的情感变化敏感',
    ],
    challenges: [
      '过度担心关系的稳定性',
      '可能表现出粘人或需索的行为',
      '难以在独处时感到舒适',
      '可能将伴侣的正常行为解读为拒绝信号',
    ],
    suggestions: [
      '培养自我价值感，不依赖他人的认可',
      '学习情绪调节技巧，如正念冥想',
      '发展个人爱好和社交圈',
      '练习给予伴侣空间而不感到不安',
      '在咨询师帮助下探索焦虑的根源',
    ],
  },
  avoidant: {
    name: '回避型依恋',
    color: 'text-purple-700',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-200',
    icon: AlertCircle,
    description: '你重视独立和自主，在情感上倾向于保持距离。过度的亲密可能让你感到不舒服。',
    characteristics: [
      '高度重视独立和自主',
      '倾向于情感上保持距离',
      '不太愿意分享内心深处的感受',
      '可能将依赖视为软弱',
    ],
    strengths: [
      '自力更生和独立',
      '在压力下保持冷静',
      '不需要持续的情感确认',
      '能够独立解决问题',
    ],
    challenges: [
      '难以建立深层情感联系',
      '可能显得冷淡或疏远',
      '避免讨论情感话题',
      '在伴侣寻求亲密时感到压力',
    ],
    suggestions: [
      '练习识别和表达自己的情感',
      '尝试逐步增加与伴侣的情感分享',
      '认识到脆弱不等于软弱',
      '在安全的环境中练习亲密行为',
      '考虑咨询以探索回避模式的来源',
    ],
  },
  fearful: {
    name: '恐惧型依恋',
    color: 'text-red-700',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    icon: Info,
    description: '你既渴望亲密关系又害怕受伤。这种矛盾的感觉可能让你在关系中感到困惑和不安。',
    characteristics: [
      '对亲密关系有矛盾的感觉',
      '既害怕被拒绝也害怕过度亲密',
      '情绪可能波动较大',
      '在关系中感到不确定和焦虑',
    ],
    strengths: [
      '对关系动态有深刻理解',
      '能够同时看到多个角度',
      '高度的自我意识',
      '对他人的痛苦有同理心',
    ],
    challenges: [
      '在关系中感到矛盾和纠结',
      '难以信任自己和他人',
      '可能出现不一致的行为模式',
      '容易被情绪淹没',
    ],
    suggestions: [
      '寻求专业咨询建立安全感',
      '学习情绪调节和自我安抚技巧',
      '在安全关系中逐步建立信任',
      '练习正念以保持当下的觉知',
      '识别并挑战消极的思维模式',
      '培养稳定的支持系统',
    ],
  },
};

export default function ResultsPage({ result, onRestart }: ResultsPageProps) {
  const info = typeInfo[result.type];
  const Icon = info.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-pink-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="flex justify-center mb-6">
            <div className={`w-20 h-20 ${info.bgColor} rounded-3xl flex items-center justify-center border-2 ${info.borderColor}`}>
              <Icon className={`w-10 h-10 ${info.color}`} />
            </div>
          </div>

          <h1 className={`text-3xl md:text-4xl font-bold text-center mb-2 ${info.color}`}>
            {info.name}
          </h1>
          <p className="text-center text-gray-600 text-lg mb-8">
            {info.description}
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className={`${info.bgColor} border ${info.borderColor} rounded-xl p-6`}>
              <h3 className="font-semibold text-gray-900 mb-2">焦虑维度</h3>
              <div className="flex items-end gap-3">
                <span className={`text-4xl font-bold ${info.color}`}>
                  {result.anxietyScore.toFixed(2)}
                </span>
                <span className="text-gray-500 mb-1">/ 7.00</span>
              </div>
              <div className="w-full bg-white rounded-full h-3 mt-3">
                <div
                  className={`h-3 rounded-full ${info.bgColor.replace('50', '400')}`}
                  style={{ width: `${(result.anxietyScore / 7) * 100}%` }}
                />
              </div>
            </div>

            <div className={`${info.bgColor} border ${info.borderColor} rounded-xl p-6`}>
              <h3 className="font-semibold text-gray-900 mb-2">回避维度</h3>
              <div className="flex items-end gap-3">
                <span className={`text-4xl font-bold ${info.color}`}>
                  {result.avoidanceScore.toFixed(2)}
                </span>
                <span className="text-gray-500 mb-1">/ 7.00</span>
              </div>
              <div className="w-full bg-white rounded-full h-3 mt-3">
                <div
                  className={`h-3 rounded-full ${info.bgColor.replace('50', '400')}`}
                  style={{ width: `${(result.avoidanceScore / 7) * 100}%` }}
                />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${info.bgColor.replace('50', '500')}`} />
                主要特征
              </h3>
              <ul className="space-y-2">
                {info.characteristics.map((char, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-700">
                    <span className="text-pink-600 mt-1">•</span>
                    <span>{char}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500" />
                优势
              </h3>
              <ul className="space-y-2">
                {info.strengths.map((strength, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-700">
                    <span className="text-green-600 mt-1">✓</span>
                    <span>{strength}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                挑战
              </h3>
              <ul className="space-y-2">
                {info.challenges.map((challenge, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-700">
                    <span className="text-amber-600 mt-1">!</span>
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`${info.bgColor} border ${info.borderColor} rounded-xl p-6`}>
              <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${info.bgColor.replace('50', '500')}`} />
                改进建议
              </h3>
              <ul className="space-y-2">
                {info.suggestions.map((suggestion, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-700">
                    <span className={`${info.color} mt-1`}>→</span>
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600 mb-4 text-center">
              依恋模式是可以改变的。通过自我觉察、专业帮助和积极实践，你可以朝向更安全的依恋模式发展。
            </p>
            <button
              onClick={onRestart}
              className="w-full py-3 border-2 border-pink-400 text-pink-600 rounded-xl font-medium hover:bg-pink-50 transition-all"
            >
              重新测试
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
