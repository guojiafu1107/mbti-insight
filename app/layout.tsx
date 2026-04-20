import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MBTI Insight - 专业性格测试',
  description: '基于93题标准问卷的MBTI性格测试，帮助你更好地了解自己',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-50">
        {children}
      </body>
    </html>
  )
}
