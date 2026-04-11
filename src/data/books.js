export const categories = [
  { id: 1, name: '文学', icon: '📚' },
  { id: 2, name: '社科', icon: '🏛️' },
  { id: 3, name: '科技', icon: '💻' },
  { id: 4, name: '少儿', icon: '🧒' },
  { id: 5, name: '教辅', icon: '📖' },
  { id: 6, name: '经管', icon: '💼' },
  { id: 7, name: '艺术', icon: '🎨' },
  { id: 8, name: '生活', icon: '🏠' }
]

export const books = [
  {
    id: 1,
    name: '百年孤独',
    author: '加西亚·马尔克斯',
    publisher: '南海出版公司',
    price: 39.5,
    originalPrice: 55.0,
    cover: 'https://picsum.photos/seed/book1/200/280',
    categoryId: 1,
    rating: 4.9,
    stock: 100,
    sales: 5680,
    isbn: '9787544253994',
    pages: 360,
    publishDate: '2011-06-01',
    binding: '平装',
    description: '《百年孤独》是魔幻现实主义文学的代表作，描写了布恩迪亚家族七代人的传奇故事，以及加勒比海沿岸小镇马孔多的百年兴衰。作品融入神话传说、民间故事、历史与现实，巧妙地糅合了现实与虚幻，展现出一个瑰丽的想象世界，成为20世纪最重要的经典文学巨著之一。',
    authorIntro: '加西亚·马尔克斯（Gabriel García Márquez），哥伦比亚作家，1927年出生于哥伦比亚马格达莱纳省阿拉卡塔卡镇。1982年获诺贝尔文学奖。其作品以魔幻现实主义著称，被认为是魔幻现实主义文学的代表人物。',
    catalog: ['第一章 马孔多的创建', '第二章 布恩迪亚家族', '第三章 孤独的命运', '第四章 百年的轮回'],
    tags: ['魔幻现实主义', '诺贝尔文学奖', '经典名著'],
    reviews: [
      { user: '书迷小王', rating: 5, content: '经典中的经典，每次读都有新的感悟！', date: '2024-01-15', likes: 12 },
      { user: '文艺青年', rating: 5, content: '魔幻现实主义的巅峰之作，文字优美，情节引人入胜。', date: '2024-01-12', likes: 8 },
      { user: '读书人', rating: 4, content: '虽然有些难懂，但确实是文学史上的瑰宝。', date: '2024-01-10', likes: 5 }
    ]
  },
  {
    id: 2,
    name: '平凡的世界',
    author: '路遥',
    publisher: '人民文学出版社',
    price: 68.0,
    originalPrice: 89.0,
    cover: 'https://picsum.photos/seed/book2/200/280',
    categoryId: 1,
    rating: 4.8,
    stock: 150,
    description: '这是一部全景式地表现中国当代城乡社会生活的长篇小说，全书共三部。'
  },
  {
    id: 3,
    name: '围城',
    author: '钱钟书',
    publisher: '人民文学出版社',
    price: 32.0,
    originalPrice: 45.0,
    cover: 'https://picsum.photos/seed/book3/200/280',
    categoryId: 1,
    rating: 4.7,
    stock: 80,
    description: '钱钟书所著的长篇小说，是中国现代文学史上一部风格独特的讽刺小说。'
  },
  {
    id: 4,
    name: '活着',
    author: '余华',
    publisher: '作家出版社',
    price: 28.0,
    originalPrice: 39.0,
    cover: 'https://picsum.photos/seed/book4/200/280',
    categoryId: 1,
    rating: 4.9,
    stock: 200,
    description: '讲述了农村人福贵悲惨的人生遭遇。'
  },
  {
    id: 5,
    name: '追风筝的人',
    author: '卡勒德·胡赛尼',
    publisher: '上海人民出版社',
    price: 36.0,
    originalPrice: 49.0,
    cover: 'https://picsum.photos/seed/book5/200/280',
    categoryId: 1,
    rating: 4.8,
    stock: 120,
    description: '关于友情、背叛与救赎的感人故事。'
  },
  {
    id: 6,
    name: '人类简史',
    author: '尤瓦尔·赫拉利',
    publisher: '中信出版社',
    price: 68.0,
    originalPrice: 89.0,
    cover: 'https://picsum.photos/seed/book6/200/280',
    categoryId: 2,
    rating: 4.7,
    stock: 90,
    description: '从十万年前有生命迹象开始到21世纪资本、科技交织的人类发展史。'
  },
  {
    id: 7,
    name: '明朝那些事儿',
    author: '当年明月',
    publisher: '中国友谊出版公司',
    price: 168.0,
    originalPrice: 228.0,
    cover: 'https://picsum.photos/seed/book7/200/280',
    categoryId: 2,
    rating: 4.8,
    stock: 60,
    description: '以史料为基础，用幽默风趣的笔法讲述明朝历史。'
  },
  {
    id: 8,
    name: '思考，快与慢',
    author: '丹尼尔·卡尼曼',
    publisher: '中信出版社',
    price: 59.0,
    originalPrice: 79.0,
    cover: 'https://picsum.photos/seed/book8/200/280',
    categoryId: 2,
    rating: 4.6,
    stock: 70,
    description: '关于人类思考方式的经典著作，揭示了大脑的两种思考模式。'
  },
  {
    id: 9,
    name: '影响力',
    author: '罗伯特·西奥迪尼',
    publisher: '中国人民大学出版社',
    price: 45.0,
    originalPrice: 59.0,
    cover: 'https://picsum.photos/seed/book9/200/280',
    categoryId: 2,
    rating: 4.7,
    stock: 85,
    description: '解析为什么有些人极具说服力，而我们总是容易上当受骗。'
  },
  {
    id: 10,
    name: '乡土中国',
    author: '费孝通',
    publisher: '北京大学出版社',
    price: 25.0,
    originalPrice: 35.0,
    cover: 'https://picsum.photos/seed/book10/200/280',
    categoryId: 2,
    rating: 4.5,
    stock: 110,
    description: '研究中国农村社会的经典之作。'
  },
  {
    id: 11,
    name: 'Python编程：从入门到实践',
    author: '埃里克·马瑟斯',
    publisher: '人民邮电出版社',
    price: 89.0,
    originalPrice: 119.0,
    cover: 'https://picsum.photos/seed/book11/200/280',
    categoryId: 3,
    rating: 4.9,
    stock: 200,
    description: 'Python入门经典书籍，包含基础知识和实战项目。'
  },
  {
    id: 12,
    name: '算法导论',
    author: '托马斯·科尔曼',
    publisher: '机械工业出版社',
    price: 128.0,
    originalPrice: 168.0,
    cover: 'https://picsum.photos/seed/book12/200/280',
    categoryId: 3,
    rating: 4.8,
    stock: 50,
    description: '算法领域的经典教材，全面介绍算法设计与分析。'
  },
  {
    id: 13,
    name: '浪潮之巅',
    author: '吴军',
    publisher: '人民邮电出版社',
    price: 55.0,
    originalPrice: 75.0,
    cover: 'https://picsum.photos/seed/book13/200/280',
    categoryId: 3,
    rating: 4.7,
    stock: 95,
    description: '系统介绍了AT&T、IBM、苹果等公司的发展历史。'
  },
  {
    id: 14,
    name: '代码整洁之道',
    author: '罗伯特·C·马丁',
    publisher: '人民邮电出版社',
    price: 69.0,
    originalPrice: 89.0,
    cover: 'https://picsum.photos/seed/book14/200/280',
    categoryId: 3,
    rating: 4.6,
    stock: 75,
    description: '讲述如何编写高质量代码的经典之作。'
  },
  {
    id: 15,
    name: '黑客与画家',
    author: '保罗·格雷厄姆',
    publisher: '人民邮电出版社',
    price: 45.0,
    originalPrice: 59.0,
    cover: 'https://picsum.photos/seed/book15/200/280',
    categoryId: 3,
    rating: 4.5,
    stock: 80,
    description: '探讨编程与创业的深刻见解。'
  },
  {
    id: 16,
    name: '米小圈上学记',
    author: '北猫',
    publisher: '四川少年儿童出版社',
    price: 25.0,
    originalPrice: 35.0,
    cover: 'https://picsum.photos/seed/book16/200/280',
    categoryId: 4,
    rating: 4.8,
    stock: 300,
    description: '有趣的校园日记小说，适合小学生阅读。'
  },
  {
    id: 17,
    name: '神奇校车',
    author: '乔安娜·柯尔',
    publisher: '贵州人民出版社',
    price: 128.0,
    originalPrice: 168.0,
    cover: 'https://picsum.photos/seed/book17/200/280',
    categoryId: 4,
    rating: 4.9,
    stock: 150,
    description: '一套融合科学知识的冒险故事绘本。'
  },
  {
    id: 18,
    name: '大中华寻宝记',
    author: '孙家裕',
    publisher: '二十一世纪出版社',
    price: 35.0,
    originalPrice: 45.0,
    cover: 'https://picsum.photos/seed/book18/200/280',
    categoryId: 4,
    rating: 4.7,
    stock: 180,
    description: '以漫画形式介绍中国各地地理历史知识。'
  },
  {
    id: 19,
    name: '父与子',
    author: '埃·奥·卜劳恩',
    publisher: '译林出版社',
    price: 18.0,
    originalPrice: 28.0,
    cover: 'https://picsum.photos/seed/book19/200/280',
    categoryId: 4,
    rating: 4.8,
    stock: 250,
    description: '经典的德国幽默漫画，展现父子情深。'
  },
  {
    id: 20,
    name: '我爸爸',
    author: '安东尼·布朗',
    publisher: '河北教育出版社',
    price: 32.0,
    originalPrice: 42.0,
    cover: 'https://picsum.photos/seed/book20/200/280',
    categoryId: 4,
    rating: 4.9,
    stock: 200,
    description: '温馨的亲子绘本，适合幼儿阅读。'
  },
  {
    id: 21,
    name: '考研英语词汇',
    author: '朱伟',
    publisher: '北京航空航天大学出版社',
    price: 49.0,
    originalPrice: 69.0,
    cover: 'https://picsum.photos/seed/book21/200/280',
    categoryId: 5,
    rating: 4.6,
    stock: 300,
    description: '考研英语必备词汇书。'
  },
  {
    id: 22,
    name: '高等数学',
    author: '同济大学数学系',
    publisher: '高等教育出版社',
    price: 47.0,
    originalPrice: 59.0,
    cover: 'https://picsum.photos/seed/book22/200/280',
    categoryId: 5,
    rating: 4.7,
    stock: 400,
    description: '大学高等数学经典教材。'
  },
  {
    id: 23,
    name: '高考必刷题',
    author: '杜志建',
    publisher: '新疆青少年出版社',
    price: 58.0,
    originalPrice: 78.0,
    cover: 'https://picsum.photos/seed/book23/200/280',
    categoryId: 5,
    rating: 4.5,
    stock: 250,
    description: '高考复习资料，帮助学生巩固知识点。'
  },
  {
    id: 24,
    name: '五年高考三年模拟',
    author: '曲一线',
    publisher: '教育科学出版社',
    price: 68.0,
    originalPrice: 88.0,
    cover: 'https://picsum.photos/seed/book24/200/280',
    categoryId: 5,
    rating: 4.6,
    stock: 280,
    description: '经典高考复习资料。'
  },
  {
    id: 25,
    name: '中小学古诗词大全',
    author: '王力',
    publisher: '中华书局',
    price: 35.0,
    originalPrice: 49.0,
    cover: 'https://picsum.photos/seed/book25/200/280',
    categoryId: 5,
    rating: 4.7,
    stock: 180,
    description: '收录中小学阶段必备古诗词。'
  },
  {
    id: 26,
    name: '富爸爸穷爸爸',
    author: '罗伯特·清崎',
    publisher: '四川文艺出版社',
    price: 39.0,
    originalPrice: 55.0,
    cover: 'https://picsum.photos/seed/book26/200/280',
    categoryId: 6,
    rating: 4.7,
    stock: 150,
    description: '理财经典入门书籍，传授财商知识。'
  },
  {
    id: 27,
    name: '牛奶可乐经济学',
    author: '罗伯特·弗兰克',
    publisher: '北京大学出版社',
    price: 29.0,
    originalPrice: 39.0,
    cover: 'https://picsum.photos/seed/book27/200/280',
    categoryId: 6,
    rating: 4.5,
    stock: 120,
    description: '用经济学原理解释日常生活中的现象。'
  },
  {
    id: 28,
    name: '卓有成效的管理者',
    author: '彼得·德鲁克',
    publisher: '机械工业出版社',
    price: 49.0,
    originalPrice: 69.0,
    cover: 'https://picsum.photos/seed/book28/200/280',
    categoryId: 6,
    rating: 4.8,
    stock: 90,
    description: '管理学经典之作，提升管理效能。'
  },
  {
    id: 29,
    name: '从零开始学理财',
    author: '简七',
    publisher: '中信出版社',
    price: 45.0,
    originalPrice: 59.0,
    cover: 'https://picsum.photos/seed/book29/200/280',
    categoryId: 6,
    rating: 4.6,
    stock: 140,
    description: '适合理财小白的入门指南。'
  },
  {
    id: 30,
    name: '营销笔记',
    author: '小马宋',
    publisher: '机械工业出版社',
    price: 59.0,
    originalPrice: 79.0,
    cover: 'https://picsum.photos/seed/book30/200/280',
    categoryId: 6,
    rating: 4.7,
    stock: 100,
    description: '实战营销经验分享。'
  },
  {
    id: 31,
    name: '世界美术作品欣赏',
    author: '张敢',
    publisher: '高等教育出版社',
    price: 88.0,
    originalPrice: 118.0,
    cover: 'https://picsum.photos/seed/book31/200/280',
    categoryId: 7,
    rating: 4.6,
    stock: 60,
    description: '精选世界名画，图文并茂欣赏艺术。'
  },
  {
    id: 32,
    name: '摄影构图艺术',
    author: '迈克尔·弗里曼',
    publisher: '人民邮电出版社',
    price: 79.0,
    originalPrice: 99.0,
    cover: 'https://picsum.photos/seed/book32/200/280',
    categoryId: 7,
    rating: 4.7,
    stock: 80,
    description: '讲解摄影构图技巧的专业书籍。'
  },
  {
    id: 33,
    name: '吉他入门教程',
    author: '刘传',
    publisher: '同心出版社',
    price: 35.0,
    originalPrice: 49.0,
    cover: 'https://picsum.photos/seed/book33/200/280',
    categoryId: 7,
    rating: 4.5,
    stock: 120,
    description: '零基础吉他学习指南。'
  },
  {
    id: 34,
    name: '素描基础教程',
    author: '祝帅',
    publisher: '中国纺织出版社',
    price: 45.0,
    originalPrice: 59.0,
    cover: 'https://picsum.photos/seed/book34/200/280',
    categoryId: 7,
    rating: 4.6,
    stock: 100,
    description: '系统学习素描的基础教材。'
  },
  {
    id: 35,
    name: '色彩心理学',
    author: '内藤久弘',
    publisher: '中信出版社',
    price: 39.0,
    originalPrice: 52.0,
    cover: 'https://picsum.photos/seed/book35/200/280',
    categoryId: 7,
    rating: 4.4,
    stock: 90,
    description: '解读色彩与心理的关系。'
  },
  {
    id: 36,
    name: '家常菜大全',
    author: '文怡',
    publisher: '中国轻工业出版社',
    price: 49.0,
    originalPrice: 69.0,
    cover: 'https://picsum.photos/seed/book36/200/280',
    categoryId: 8,
    rating: 4.8,
    stock: 200,
    description: '收录千道家常菜做法。'
  },
  {
    id: 37,
    name: '瑜伽入门教程',
    author: '林晓海',
    publisher: '化学工业出版社',
    price: 39.0,
    originalPrice: 55.0,
    cover: 'https://picsum.photos/seed/book37/200/280',
    categoryId: 8,
    rating: 4.6,
    stock: 150,
    description: '适合初学者的瑜伽练习指南。'
  },
  {
    id: 38,
    name: '养生堂',
    author: '杨力',
    publisher: '北京联合出版公司',
    price: 45.0,
    originalPrice: 59.0,
    cover: 'https://picsum.photos/seed/book38/200/280',
    categoryId: 8,
    rating: 4.5,
    stock: 130,
    description: '中医养生保健知识。'
  },
  {
    id: 39,
    name: '收纳整理指南',
    author: '辜井',
    publisher: '江苏凤凰科学技术出版社',
    price: 42.0,
    originalPrice: 56.0,
    cover: 'https://picsum.photos/seed/book39/200/280',
    categoryId: 8,
    rating: 4.7,
    stock: 140,
    description: '实用的家居收纳技巧。'
  },
  {
    id: 40,
    name: '宠物养护手册',
    author: '吴边',
    publisher: '中国农业大学出版社',
    price: 35.0,
    originalPrice: 48.0,
    cover: 'https://picsum.photos/seed/book40/200/280',
    categoryId: 8,
    rating: 4.4,
    stock: 110,
    description: '常见宠物养护知识。'
  },
  {
    id: 41,
    name: '红楼梦',
    author: '曹雪芹',
    publisher: '人民文学出版社',
    price: 59.0,
    originalPrice: 79.0,
    cover: 'https://picsum.photos/seed/book41/200/280',
    categoryId: 1,
    rating: 4.9,
    stock: 180,
    description: '中国古典四大名著之一，展现封建社会百态。'
  },
  {
    id: 42,
    name: '三体',
    author: '刘慈欣',
    publisher: '重庆出版社',
    price: 38.0,
    originalPrice: 52.0,
    cover: 'https://picsum.photos/seed/book42/200/280',
    categoryId: 3,
    rating: 4.9,
    stock: 220,
    description: '中国科幻文学里程碑作品。'
  }
]

export const banners = [
  { id: 1, image: 'https://picsum.photos/seed/banner1/750/300', link: '/book/42' },
  { id: 2, image: 'https://picsum.photos/seed/banner2/750/300', link: '/book/11' },
  { id: 3, image: 'https://picsum.photos/seed/banner3/750/300', link: '/category' }
]

export const getBookById = (id) => {
  return books.find(book => book.id === parseInt(id))
}

export const getBooksByCategory = (categoryId) => {
  return books.filter(book => book.categoryId === categoryId)
}

export const getCategoryById = (id) => {
  return categories.find(cat => cat.id === id)
}

export const searchBooks = (keyword) => {
  const kw = keyword.toLowerCase()
  return books.filter(book => 
    book.name.toLowerCase().includes(kw) || 
    book.author.toLowerCase().includes(kw)
  )
}

export const getHotBooks = (limit = 10) => {
  return [...books].sort((a, b) => b.rating - a.rating).slice(0, limit)
}

export const getNewBooks = (limit = 10) => {
  return books.slice(0, limit)
}
