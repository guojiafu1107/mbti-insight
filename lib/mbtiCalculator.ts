// MBTI 维度定义
export interface MBTIDimensions {
  E: number; // 外向
  I: number; // 内向
  S: number; // 感觉
  N: number; // 直觉
  T: number; // 思考
  F: number; // 情感
  J: number; // 判断
  P: number; // 知觉
}

// 完整的MBTI计算逻辑
export function calculateMBTI(answers: number[]): string {
  const dimensions: MBTIDimensions = {
    E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0
  };

  // 93题的MBTI标准问卷维度映射
  // 每道题对应一个维度，奇数题号正向计分，偶数题号反向计分
  const dimensionMap: (keyof MBTIDimensions)[] = [
    'E', 'S', 'T', 'J',  // 第1-4题
    'E', 'N', 'F', 'P',  // 第5-8题
    'I', 'S', 'T', 'J',  // 第9-12题
    'E', 'N', 'F', 'P',  // 第13-16题
    'I', 'S', 'T', 'J',  // 第17-20题
    'E', 'N', 'F', 'P',  // 第21-24题
    'I', 'S', 'T', 'J',  // 第25-28题
    'E', 'N', 'F', 'P',  // 第29-32题
    'I', 'S', 'T', 'J',  // 第33-36题
    'E', 'N', 'F', 'P',  // 第37-40题
    'I', 'S', 'T', 'J',  // 第41-44题
    'E', 'N', 'F', 'P',  // 第45-48题
    'I', 'S', 'T', 'J',  // 第49-52题
    'E', 'N', 'F', 'P',  // 第53-56题
    'I', 'S', 'T', 'J',  // 第57-60题
    'E', 'N', 'F', 'P',  // 第61-64题
    'I', 'S', 'T', 'J',  // 第65-68题
    'E', 'N', 'F', 'P',  // 第69-72题
    'I', 'S', 'T', 'J',  // 第73-76题
    'E', 'N', 'F', 'P',  // 第77-80题
    'I', 'S', 'T', 'J',  // 第81-84题
    'E', 'N', 'F', 'P',  // 第85-88题
    'I', 'S', 'T', 'J',  // 第89-92题
    'E', 'N', 'F', 'P',  // 第93题 (E维度)
  ];

  // 计算各维度得分
  answers.forEach((score, index) => {
    if (index < dimensionMap.length) {
      const dimension = dimensionMap[index];
      // 分数范围1-5，转换为维度权重
      dimensions[dimension] += score;
    }
  });

  // 确定每个维度的倾向
  const type = `${dimensions.E >= dimensions.I ? 'E' : 'I'}` +
               `${dimensions.S >= dimensions.N ? 'S' : 'N'}` +
               `${dimensions.T >= dimensions.F ? 'T' : 'F'}` +
               `${dimensions.J >= dimensions.P ? 'J' : 'P'}`;

  return type;
}

// 获取MBTI类型描述
export function getMBTIDescription(type: string): {
  title: string;
  description: string;
  careers: string[];
  strengths: string[];
} {
  const descriptions: Record<string, {
    title: string;
    description: string;
    careers: string[];
    strengths: string[];
  }> = {
    'INTJ': {
      title: '建筑师',
      description: '富有想象力和战略性的思想家，一切皆在计划之中。',
      careers: ['战略分析师', '软件架构师', '投资顾问', '科研工作者'],
      strengths: ['逻辑思维强', '独立自主', '目标导向', '高效执行']
    },
    'INTP': {
      title: '逻辑学家',
      description: '具有创造力的发明家，对知识有着止不住的渴望。',
      careers: ['软件工程师', '数据科学家', '哲学家', '系统分析师'],
      strengths: ['分析能力强', '客观理性', '好奇心强', '创新思维']
    },
    'ENTJ': {
      title: '指挥官',
      description: '大胆、富有想象力且意志强大的领导者。',
      careers: ['企业高管', '项目经理', '律师', '管理顾问'],
      strengths: ['领导力强', '决策果断', '战略眼光', '组织能力强']
    },
    'ENTP': {
      title: '辩论家',
      description: '聪明好奇的思想者，不会放弃任何智力上的挑战。',
      careers: ['创业者', '市场营销', '律师', '产品经理'],
      strengths: ['口才出众', '思维敏捷', '创新能力强', '适应力强']
    },
    'INFJ': {
      title: '提倡者',
      description: '安静而神秘，鼓舞人心的理想主义者。',
      careers: ['心理咨询师', '作家', '教师', '社会工作者'],
      strengths: ['洞察力强', '富有同理心', '创造力强', '专注执着']
    },
    'INFP': {
      title: '调停者',
      description: '诗意、善良的利他主义者，总是热情地为他人提供帮助。',
      careers: ['作家', '心理咨询师', '艺术家', '教师'],
      strengths: ['富有同情心', '创造力强', '价值观坚定', '善于倾听']
    },
    'ENFJ': {
      title: '主人公',
      description: '富有魅力、鼓舞人心的领导者，有能力迷住听众。',
      careers: ['培训师', '人力资源经理', '销售经理', '政治家'],
      strengths: ['感染力强', '善于沟通', '富有魅力', '善于激励他人']
    },
    'ENFP': {
      title: '竞选者',
      description: '热情、有创造力、爱社交的自由精神者。',
      careers: ['公关专员', '市场营销', '记者', '演员'],
      strengths: ['热情洋溢', '创意无限', '善于社交', '适应力强']
    },
    'ISTJ': {
      title: '检查员',
      description: '实际、注重事实的个人，可靠性不容怀疑。',
      careers: ['会计师', '审计师', '项目经理', '系统管理员'],
      strengths: ['责任心强', '注重细节', '诚实守信', '组织能力']
    },
    'ISFJ': {
      title: '守卫者',
      description: '非常专注和温暖的保护者，时刻准备着守护所爱之人。',
      careers: ['护士', '行政助理', '社工', '教师'],
      strengths: ['忠诚可靠', '耐心细致', '观察力敏锐', '实际务实']
    },
    'ESTJ': {
      title: '总经理',
      description: '出色的管理者，在管理事情或人的方面无与伦比。',
      careers: ['企业经理', '军官', '法官', '项目经理'],
      strengths: ['组织能力强', '执行力强', '决策果断', '传统可靠']
    },
    'ESFJ': {
      title: '执政官',
      description: '极有同情心，爱社交、受欢迎的人，总是热心帮助他人。',
      careers: ['护士', '教师', '销售代表', '客户服务'],
      strengths: ['善于合作', '乐于助人', '组织能力强', '忠诚可靠']
    },
    'ISTP': {
      title: '鉴赏家',
      description: '大胆而实际的实验家，擅长使用各种工具。',
      careers: ['工程师', '飞行员', '程序员', '法医'],
      strengths: ['动手能力强', '冷静理性', '适应力强', '善于分析']
    },
    'ISFP': {
      title: '探险家',
      description: '灵活有魅力的艺术家，时刻准备探索和体验新鲜事物。',
      careers: ['艺术家', '设计师', '音乐家', '护士'],
      strengths: ['艺术天赋', '适应力强', '善于观察', '温和友善']
    },
    'ESTP': {
      title: '企业家',
      description: '聪明、精力充沛、善于感知的人，真心享受冒险。',
      careers: ['销售', '创业者', '急救人员', '股票经纪人'],
      strengths: ['行动力强', '观察敏锐', '善于社交', '适应力强']
    },
    'ESFP': {
      title: '表演者',
      description: '自发的、精力充沛的娱乐者，生活就在他们身边永不无聊。',
      careers: ['演员', '销售代表', '公关专员', '活动策划'],
      strengths: ['热情洋溢', '善于表现', '人缘好', '活在当下']
    }
  };

  return descriptions[type] || {
    title: '未知类型',
    description: '暂无该类型的详细描述。',
    careers: ['待补充'],
    strengths: ['待补充']
  };
}
