import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        <div className="mb-8">
          <span className="inline-block px-4 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium mb-4">
            专业性格测试
          </span>
          <h1 className="text-5xl font-bold mb-4 text-gradient">
            MBTI Insight
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            基于93题标准问卷的科学性格测试<br />
            帮助你更好地了解自己，发现潜在优势
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          <div className="card p-6">
            <div className="text-3xl mb-2">🧠</div>
            <h3 className="font-semibold mb-1">科学测评</h3>
            <p className="text-sm text-gray-500">基于经典MBTI理论</p>
          </div>
          <div className="card p-6">
            <div className="text-3xl mb-2">⚡</div>
            <h3 className="font-semibold mb-1">快速准确</h3>
            <p className="text-sm text-gray-500">约15分钟完成测试</p>
          </div>
          <div className="card p-6">
            <div className="text-3xl mb-2">📊</div>
            <h3 className="font-semibold mb-1">详细报告</h3>
            <p className="text-sm text-gray-500">个性化性格分析</p>
          </div>
        </div>

        <Link href="/test" className="btn-primary inline-block text-lg px-10 py-4">
          开始测试
        </Link>

        <p className="mt-6 text-sm text-gray-500">
          已有 10,000+ 用户通过测试了解自己
        </p>
      </div>

      {/* 16种类型展示 */}
      <div className="max-w-4xl w-full mt-20">
        <h2 className="text-2xl font-bold text-center mb-8">探索 16 种人格类型</h2>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
          {['INTJ', 'INTP', 'ENTJ', 'ENTP', 'INFJ', 'INFP', 'ENFJ', 'ENFP',
            'ISTJ', 'ISFJ', 'ESTJ', 'ESFJ', 'ISTP', 'ISFP', 'ESTP', 'ESFP'].map((type) => (
            <div 
              key={type}
              className="bg-white rounded-lg p-3 text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <span className="font-bold text-indigo-600">{type}</span>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
