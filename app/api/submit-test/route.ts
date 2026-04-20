import { NextResponse } from 'next/server';
import { calculateMBTI } from '@/lib/mbtiCalculator';
import { saveTestResult, isRedisConnected } from '@/lib/redis';

export async function POST(request: Request) {
  try {
    const { answers } = await request.json();

    // 验证答案
    if (!Array.isArray(answers) || answers.length !== 93) {
      return NextResponse.json(
        { error: 'Invalid answers: must provide exactly 93 answers' },
        { status: 400 }
      );
    }

    // 1. 计算 MBTI 类型
    const type = calculateMBTI(answers);

    // 2. 生成唯一 ID
    const resultId = crypto.randomUUID();

    // 3. 准备结果数据
    const resultData = {
      type,
      answers,
      timestamp: Date.now(),
    };

    // 4. 存入 Redis（如果配置）或本地存储
    let saved = false;
    if (isRedisConnected()) {
      saved = await saveTestResult(resultId, resultData);
    }

    // 5. 返回结果页链接
    return NextResponse.json({ 
      id: resultId, 
      type,
      saved,
      message: saved ? 'Result saved successfully' : 'Result calculated but not saved (Redis not configured)'
    });

  } catch (error) {
    console.error('Error processing test submission:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
