export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    const { prompt, answers } = req.body;
    
    // 分析答案映射到 MBTI
    const types = ['EI', 'SN', 'TF', 'JP'];
    let mbti = '';
    for (let i = 0; i < 4; i++) {
        let a = (answers.split(',')[i*2] || 0) + (answers.split(',')[i*2+1] || 0);
        mbti += a >= 1 ? types[i][0] : types[i][1];
    }

    const mbtiData = {
        'INTJ': { name: '建筑师', desc: '你是一个独立思考者，有着清晰的逻辑和远见。适合从事战略规划、技术开发、咨询顾问等工作。你善于制定长期计划，执行力强。' },
        'INTP': { name: '逻辑学家', desc: '你热爱分析问题，追求理论完整。适合科研、技术研发、数据分析等需要深度思考的工作。你善于发现问题本质。' },
        'ENTJ': { name: '指挥官', desc: '你天生具有领导能力，果断决策。适合企业管理、创业、法律等领域。你善于激励团队达成目标。' },
        'ENTP': { name: '辩论家', desc: '你思维活跃，喜欢挑战和创新。适合咨询、市场营销、媒体传播等工作。你善于发现问题的新视角。' },
        'INFJ': { name: '提倡者', desc: '你富有理想主义，关注他人成长。适合心理咨询、教育、文化艺术等领域。你善于理解他人需求。' },
        'INFP': { name: '调停者', desc: '你内心温暖，追求意义和价值。适合写作、心理咨询、艺术创作等工作。你善于发现美好。' },
        'ENFJ': { name: '主人公', desc: '你天生具有领袖魅力，善于激励他人。适合人力资源、培训、教育管理等工作。你善于帮助他人成长。' },
        'ENFP': { name: '竞选者', desc: '你热情洋溢，充满创意和灵感。适合市场营销、广告创意、公关等工作。你善于激发团队热情。' },
        'ISTJ': { name: '物流师', desc: '你稳重可靠，注重细节和规则。适合财务、审计、行政管理等工作。你善于确保任务准确完成。' },
        'ISFJ': { name: '守卫者', desc: '你细心体贴，关注他人需求。适合护理、教育、服务行业等工作。你善于照顾他人。' },
        'ESTJ': { name: '总经理', desc: '你组织能力强，注重效率和结果。适合项目管理、物流、企业运营等工作。你善于建立秩序。' },
        'ESFJ': { name: '执政官', desc: '你热情友好，重视人际关系。适合人力资源、服务业、销售等工作。你善于创造和谐氛围。' },
        'ISTP': { name: '鉴赏家', desc: '你动手能力强，喜欢研究原理。适合技术工程、机械制造、维修等工作。你善于解决实际问题。' },
        'ISFP': { name: '探险家', desc: '你审美敏锐，追求内心平静。适合艺术设计、手工艺、烹饪等工作。你善于发现美。' },
        'ESTP': { name: '企业家', desc: '你行动力强，善于把握机会。适合销售、商务谈判、创业等工作。你善于在竞争中取胜。' },
        'ESFP': { name: '表演者', desc: '你热情奔放，享受当下。适合表演、餐饮、娱乐行业等工作。你善于活跃气氛。' }
    };

    const result = mbtiData[mbti] || { name: mbti, desc: '你是一个独特的性格类型，继续探索自己吧！' };
    
    res.json({
        type: mbti,
        name: result.name,
        description: result.desc
    });
}