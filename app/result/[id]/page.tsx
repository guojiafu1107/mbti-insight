'use client';

import { getMBTIDescription } from '@/lib/mbtiCalculator';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

interface ResultPageProps {
  params: {
    id: string;
  };
}

export default function ResultPage({ params }: ResultPageProps) {
  const { id } = params;
  const searchParams = useSearchParams();
  const typeFromQuery = searchParams.get('type');
  const [copied, setCopied] = useState(false);
  const [origin, setOrigin] = useState('');
  
  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  // 使用 URL 参数中的类型
  const mbtiType = typeFromQuery;

  if (!mbtiType) {
    notFound();
  }

  const description = getMBTIDescription(mbtiType);
  
  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* 结果头部 */}
        <div className="text-center mb-10">
          <span className="inline-block px-4 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-4">
            测试完成
          </span>
          <h1 className="text-6xl font-bold text-gradient mb-2">
            {mbtiType}
          </h1>
          <p className="text-2xl text-gray-600">{description.title}</p>
        </div>

        {/* 性格描述卡片 */}
        <div className="card mb-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <span className="text-2xl mr-2">📝</span>
            性格描述
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {description.description}
          </p>
        </div>

        {/* 优势 */}
        <div className="card mb-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <span className="text-2xl mr-2">💪</span>
            你的优势
          </h2>
          <div className="grid grid-cols-2 gap-3">
            {description.strengths.map((strength, index) => (
              <div 
                key={index}
                className="bg-indigo-50 rounded-lg p-3 text-center text-indigo-700 font-medium"
              >
                {strength}
              </div>
            ))}
          </div>
        </div>

        {/* 适合职业 */}
        <div className="card mb-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <span className="text-2xl mr-2">💼</span>
            推荐职业
          </h2>
          <div className="flex flex-wrap gap-2">
            {description.careers.map((career, index) => (
              <span 
                key={index}
                className="bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-medium"
              >
                {career}
              </span>
            ))}
          </div>
        </div>

        {/* 维度解析 */}
        <div className="card mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center">
            <span className="text-2xl mr-2">📊</span>
            维度解析
          </h2>
          <div className="space-y-4">
            <DimensionBar 
              label="精力来源" 
              left="内向(I)" 
              right="外向(E)" 
              type={mbtiType[0]} 
            />
            <DimensionBar 
              label="认知方式" 
              left="直觉(N)" 
              right="感觉(S)" 
              type={mbtiType[1]} 
            />
            <DimensionBar 
              label="决策方式" 
              left="情感(F)" 
              right="思考(T)" 
              type={mbtiType[2]} 
            />
            <DimensionBar 
              label="生活方式" 
              left="知觉(P)" 
              right="判断(J)" 
              type={mbtiType[3]} 
            />
          </div>
        </div>

        {/* 分享区域 */}
        <div className="card mb-8 text-center">
          <h2 className="text-xl font-semibold mb-4">分享你的结果</h2>
          <p className="text-gray-600 mb-4">
            分享链接给朋友，让他们也了解自己的性格类型
          </p>
          <div className="flex items-center gap-2 max-w-md mx-auto">
            <input 
              type="text" 
              value={`${origin}/result/${id}`}
              readOnly
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-sm bg-gray-50"
            />
            <button 
              onClick={handleCopy}
              className="btn-primary whitespace-nowrap"
            >
              {copied ? '已复制！' : '复制链接'}
            </button>
          </div>
        </div>

        {/* 返回按钮 */}
        <div className="text-center">
          <Link href="/" className="btn-secondary inline-block">
            返回首页
          </Link>
        </div>
      </div>
    </main>
  );
}

// 维度条组件
function DimensionBar({ 
  label, 
  left, 
  right, 
  type 
}: { 
  label: string; 
  left: string; 
  right: string; 
  type: string;
}) {
  const isRight = ['E', 'S', 'T', 'J'].includes(type);
  
  return (
    <div>
      <div className="flex justify-between text-sm text-gray-600 mb-1">
        <span>{left}</span>
        <span className="font-medium text-gray-900">{label}</span>
        <span>{right}</span>
      </div>
      <div className="h-3 bg-gray-200 rounded-full overflow-hidden flex">
        <div 
          className={`h-full transition-all duration-500 ${
            !isRight ? 'bg-indigo-600 w-3/5' : 'bg-gray-300 w-2/5'
          }`}
        />
        <div 
          className={`h-full transition-all duration-500 ${
            isRight ? 'bg-indigo-600 w-3/5' : 'bg-gray-300 w-2/5'
          }`}
        />
      </div>
    </div>
  );
}
