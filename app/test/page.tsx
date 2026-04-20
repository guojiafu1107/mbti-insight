'use client';

import { useState } from 'react';
import { questions, answerOptions } from '@/lib/questions';
import { calculateMBTI } from '@/lib/mbtiCalculator';

export default function TestPage() {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAnswer = async (score: number) => {
    const newAnswers = [...answers, score];
    setAnswers(newAnswers);

    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      // 最后一题，前端计算结果
      setIsSubmitting(true);
      
      // 计算MBTI类型
      const type = calculateMBTI(newAnswers);
      
      // 生成唯一ID（简化版）
      const resultId = Date.now().toString(36) + Math.random().toString(36).substr(2);
      
      // 跳转到结果页
      window.location.href = `/result/${resultId}?type=${type}`;
    }
  };

  const progress = ((currentQ + 1) / questions.length) * 100;

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <div className="max-w-2xl w-full">
        {/* 进度条 */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>进度 {currentQ + 1}/{questions.length}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* 题目卡片 */}
        <div className="card min-h-[400px] flex flex-col">
          {isSubmitting ? (
            <div className="flex-1 flex flex-col items-center justify-center">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600 mb-4"></div>
              <p className="text-gray-600">正在分析你的性格类型...</p>
            </div>
          ) : (
            <>
              <div className="flex-1">
                <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium mb-4">
                  第 {currentQ + 1} 题
                </span>
                <h2 className="text-2xl font-semibold text-gray-800 mb-8">
                  {questions[currentQ].text}
                </h2>
              </div>

              {error && (
                <div className="mb-4 p-4 bg-red-50 text-red-700 rounded-lg">
                  {error}
                </div>
              )}

              <div className="space-y-3">
                {answerOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleAnswer(option.value)}
                    className="w-full text-left p-4 rounded-lg border-2 border-gray-200 
                             hover:border-indigo-500 hover:bg-indigo-50 
                             transition-all duration-200"
                  >
                    <span className="font-medium text-gray-700">{option.label}</span>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* 提示文字 */}
        <p className="text-center text-gray-500 mt-6 text-sm">
          请根据你的真实感受选择，没有对错之分
        </p>
      </div>
    </main>
  );
}
