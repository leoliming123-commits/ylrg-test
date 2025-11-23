import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { questions } from '../data/questions';
import { Answer } from '../types';

interface QuestionnairePageProps {
  onComplete: (answers: Answer[]) => void;
}

const QUESTIONS_PER_PAGE = 10;

export default function QuestionnairePage({ onComplete }: QuestionnairePageProps) {
  const [currentPage, setCurrentPage] = useState(0);
  const [answers, setAnswers] = useState<Map<number, number>>(new Map());

  const totalPages = Math.ceil(questions.length / QUESTIONS_PER_PAGE);
  const startIdx = currentPage * QUESTIONS_PER_PAGE;
  const endIdx = Math.min(startIdx + QUESTIONS_PER_PAGE, questions.length);
  const currentQuestions = questions.slice(startIdx, endIdx);

  const handleAnswer = (questionId: number, value: number) => {
    const newAnswers = new Map(answers);
    newAnswers.set(questionId, value);
    setAnswers(newAnswers);
  };

  const canGoNext = () => {
    return currentQuestions.every(q => answers.has(q.id));
  };

  const handleNext = () => {
    if (currentPage < totalPages - 1) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const answerArray: Answer[] = Array.from(answers.entries()).map(([questionId, value]) => ({
        questionId,
        value,
      }));
      onComplete(answerArray);
    }
  };

  const handlePrevious = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const progress = ((answers.size / questions.length) * 100).toFixed(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-pink-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-6 md:p-10">
          <div className="mb-8">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-600">
                第 {currentPage + 1} 页 / 共 {totalPages} 页
              </span>
              <span className="text-sm font-medium text-pink-600">
                {progress}% 完成
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-pink-400 to-rose-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="space-y-8">
            {currentQuestions.map((question, idx) => (
              <div key={question.id} className="border-b border-gray-100 pb-8 last:border-0">
                <div className="mb-4">
                  <span className="inline-block px-3 py-1 bg-pink-100 text-pink-700 text-xs font-medium rounded-full mb-3">
                    题目 {startIdx + idx + 1}
                  </span>
                  <p className="text-lg text-gray-900 font-medium">{question.text}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-gray-500 mb-2 px-1">
                    <span>非常不同意</span>
                    <span>非常同意</span>
                  </div>
                  <div className="grid grid-cols-7 gap-2">
                    {[1, 2, 3, 4, 5, 6, 7].map((value) => (
                      <button
                        key={value}
                        onClick={() => handleAnswer(question.id, value)}
                        className={`
                          h-12 rounded-lg font-semibold transition-all
                          ${
                            answers.get(question.id) === value
                              ? 'bg-gradient-to-br from-pink-400 to-rose-500 text-white shadow-lg scale-105'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }
                        `}
                      >
                        {value}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-3 mt-8">
            <button
              onClick={handlePrevious}
              disabled={currentPage === 0}
              className="flex-1 flex items-center justify-center gap-2 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5" />
              上一页
            </button>
            <button
              onClick={handleNext}
              disabled={!canGoNext()}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-pink-400 to-rose-500 text-white rounded-lg font-medium hover:from-pink-500 hover:to-rose-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              {currentPage < totalPages - 1 ? (
                <>
                  下一页
                  <ChevronRight className="w-5 h-5" />
                </>
              ) : (
                '查看结果'
              )}
            </button>
          </div>

          {!canGoNext() && (
            <p className="text-center text-sm text-gray-500 mt-4">
              请完成当前页所有题目后继续
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
