import React, { useState, useEffect } from 'https://esm.sh/react@18.2.0';
import { createRoot } from 'https://esm.sh/react-dom@18.2.0/client';
import { motion, useScroll, useTransform, AnimatePresence } from 'https://esm.sh/framer-motion@10.16.4?deps=react@18.2.0,react-dom@18.2.0';

const Navbar = () => {
  const { scrollY } = useScroll();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    return scrollY.on("change", (latest) => {
      setIsVisible(latest > 80);
    });
  }, [scrollY]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -100, opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed top-0 left-0 right-0 h-20 bg-white/80 backdrop-blur-md z-40 flex items-center justify-between px-8 md:px-16 border-b border-gray-200 shadow-sm"
        >
          <div className="text-gray-900 font-black text-lg tracking-[0.2em] uppercase">Chen Zhengfa</div>
          <div className="flex gap-8 text-sm font-medium tracking-widest text-gray-500 hidden md:flex">
            <a href="#about" className="hover:text-gray-900 transition-colors">起源</a>
            <a href="#roles" className="hover:text-gray-900 transition-colors">多维领域</a>
            <a href="#chronology" className="hover:text-gray-900 transition-colors">战略演进</a>
            <a href="#principles" className="hover:text-gray-900 transition-colors">底层架构</a>
            <a href="#philosophy" className="hover:text-gray-900 transition-colors">商业哲学</a>
          </div>
        </motion.nav>
      )}
    </AnimatePresence>
  );
};

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  
  const keywords = ["跨越边界", "重塑认知", "数据驱动", "底层逻辑"];
  
  return (
    <section id="about" className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-16 max-w-7xl mx-auto flex flex-col items-center justify-center text-center min-h-[90vh] overflow-hidden">
      <div className="absolute top-8 left-8 text-gray-300 font-black text-xs tracking-[0.2em] z-30 hidden md:block uppercase">Portfolio of Chen Zhengfa</div>
      
      {/* 背景动态装饰 */}
      <motion.div 
        style={{ y: y1, opacity }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10"
      >
        <div className="w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] rounded-full border-[1px] border-gray-200/60 absolute"></div>
        <div className="w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] rounded-full border-[1px] border-gray-200/80 absolute"></div>
        <div className="w-[40vw] h-[40vw] max-w-[400px] max-h-[400px] rounded-full border-[1px] border-gray-300 absolute"></div>
        {/* 渐变光晕 */}
        <div className="absolute w-[40vw] h-[40vw] bg-blue-50 rounded-full blur-3xl opacity-50 mix-blend-multiply translate-x-1/4 -translate-y-1/4"></div>
        <div className="absolute w-[30vw] h-[30vw] bg-orange-50 rounded-full blur-3xl opacity-50 mix-blend-multiply -translate-x-1/4 translate-y-1/4"></div>
      </motion.div>

      <div className="z-10 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <div className="flex justify-center mb-8">
            <span className="px-5 py-1.5 rounded-full border border-gray-200 text-xs font-bold tracking-[0.2em] text-gray-500 uppercase bg-white/50 backdrop-blur-md shadow-sm">
              陈正发 · 多维战略图谱
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-gray-900 tracking-tighter mb-6 relative inline-block leading-tight">
            定义无界视域
            <br/>
            <span className="text-gray-400">重构商业维度</span>
            <motion.div 
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.8, duration: 0.8, ease: "anticipate" }}
              className="absolute -bottom-2 left-0 right-0 h-2 bg-gradient-to-r from-blue-500 to-orange-500 origin-left"
            ></motion.div>
          </h1>
          
          <div className="flex flex-wrap justify-center gap-4 mt-12 mb-8">
            {keywords.map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
                className="px-6 py-2 rounded-full border border-gray-200 bg-white/50 backdrop-blur-sm text-gray-600 font-medium tracking-widest shadow-sm text-sm"
              >
                {word}
              </motion.span>
            ))}
          </div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-gray-600 leading-relaxed text-xl md:text-2xl font-light mt-8 max-w-3xl mx-auto"
          >
            在不同的领域里构建秩序。<br/>
            从底层的代码逻辑，到宏观的商业格局，<br/>
            以跨界思维连接科技、教育与量化金融。
          </motion.p>

          {/* 高级感署名落款 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-16 flex flex-col items-center gap-6"
          >
            <div className="flex items-center gap-4 text-gray-400">
              <div className="w-8 h-[1px] bg-gray-300"></div>
              <span className="tracking-[0.3em] text-sm uppercase font-semibold">Founder & Architect</span>
              <div className="w-8 h-[1px] bg-gray-300"></div>
            </div>
            <div className="text-xl font-bold tracking-widest text-gray-800">
              CHEN ZHENGFA
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

const BentoGrid = () => {
  const roles = [
    { 
      title: '全球视野', 
      subtitle: '留学咨询公司 CEO',
      desc: '以全球化视角，打破信息壁垒，连接世界顶尖教育资源。', 
      achievements: [
        '创立行业领先的国际教育品牌，年营收突破五千万',
        '搭建覆盖北美、欧洲的 500+ 常春藤名校导师网络',
        '累计助力 2000+ 学子斩获全球 Top 50 名校 Offer'
      ],
      bg: 'bg-blue-50/40 hover:bg-blue-50/80',
      border: 'border-blue-100',
      delay: 0.1 
    },
    { 
      title: '教育情怀', 
      subtitle: '综合 K12 教育集团 CEO',
      desc: '深耕基础教育，构建多元化课程矩阵，用温度与专业点亮孩子的未来。', 
      achievements: [
        '打造全学科矩阵：涵盖数学思维、剑桥英语、国际英语等核心课程',
        '全国拓展直营校区 15 家，教研团队超 300 人',
        '累计服务超 20,000 组家庭，学员口碑极佳'
      ],
      bg: 'bg-emerald-50/40 hover:bg-emerald-50/80',
      border: 'border-emerald-100',
      delay: 0.2 
    },
    { 
      title: '数理逻辑', 
      subtitle: '量化交易公司 CEO',
      desc: '以严密算法和数据驱动，在复杂市场中寻找确定性。', 
      achievements: [
        '管理规模破 5 亿的量化对冲基金，业绩稳健',
        '带队研发超低延迟高频交易系统（延迟 <1ms）',
        '基于深度学习优化多因子阿尔法策略'
      ],
      bg: 'bg-purple-50/40 hover:bg-purple-50/80',
      border: 'border-purple-100',
      delay: 0.3 
    },
    { 
      title: '底层硬核', 
      subtitle: 'BMS 嵌入式软件工程师',
      desc: '精通底层软硬件交互，构建安全、高效的能源核心。', 
      achievements: [
        '主导头部新能源车企下一代 BMS 架构设计',
        '优化电池 SOC/SOH 核心算法，提升循环寿命 15%',
        '精通 RTOS、C/C++，拥有 6 项底层技术发明专利'
      ],
      bg: 'bg-orange-50/40 hover:bg-orange-50/80',
      border: 'border-orange-100',
      delay: 0.4 
    }
  ];

  return (
    <section id="roles" className="py-24 px-6 md:px-16 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-12 text-center md:text-left"
      >
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">领域生态图谱</h2>
        <p className="text-gray-500 font-medium tracking-widest uppercase">Ecosystem & Milestones</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {roles.map((role, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: role.delay }}
            className={"group relative rounded-3xl p-8 md:p-10 shadow-sm hover:shadow-xl transition-all duration-500 border flex flex-col " + role.border + " " + role.bg}
          >
            <div className="mb-6">
              <h3 className="text-3xl md:text-4xl font-black text-gray-900 mb-2 tracking-tight">{role.title}</h3>
              <div className="text-gray-500 font-bold tracking-widest text-sm mb-4 uppercase">{role.subtitle}</div>
              <p className="text-gray-600 leading-relaxed font-light">{role.desc}</p>
            </div>
            
            <div className="mt-auto pt-6 border-t border-gray-200/50">
              <ul className="space-y-4">
                {role.achievements.map((item, idx) => (
                  <li key={idx} className="flex items-start text-gray-700 font-medium">
                    <span className="mr-3 text-gray-400 mt-1 flex-shrink-0">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                    </span>
                    <span className="leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

// --- 新增：高级感历程演进组件 (Chronology) ---
const Chronology = () => {
  const events = [
    { 
      year: "2021 - Present", 
      title: "量化金融与全球教育并行", 
      desc: "跨界创立量化交易公司，将顶级数理逻辑与算法引入金融市场，管理超5亿基金；同时带领教育集团走向全球化与多维矩阵扩张。" 
    },
    { 
      year: "2018 - 2021", 
      title: "教育版图的降维拓展", 
      desc: "从零构建综合 K12 教育集团，将硬核工程管理思维引入教育体系，全国直营15家校区，服务家庭超2万组，实现行业降维打击。" 
    },
    { 
      year: "2014 - 2018", 
      title: "极客底色的技术深耕", 
      desc: "作为核心研发力量，主导头部新能源车企下一代 BMS 架构，拿下多项底层技术专利，沉淀了极致的工程思维与代码素养。" 
    }
  ];

  return (
    <section id="chronology" className="py-24 px-6 md:px-16 max-w-7xl mx-auto border-t border-gray-200/50">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">战略演进</h2>
        <p className="text-gray-500 font-medium tracking-widest uppercase">Strategic Chronology</p>
      </motion.div>

      <div className="max-w-4xl mx-auto relative">
        {/* 时间轴主线 */}
        <div className="absolute left-[23px] md:left-1/2 md:-ml-px top-0 bottom-0 w-[2px] bg-gradient-to-b from-blue-500 via-emerald-500 to-orange-500 opacity-20"></div>

        <div className="space-y-16">
          {events.map((event, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className={`relative flex flex-col md:flex-row items-start md:items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              {/* 时间轴节点点缀 */}
              <div className="absolute left-[19px] md:left-1/2 md:-ml-[5px] top-1 md:top-auto w-2.5 h-2.5 rounded-full bg-white border-2 border-gray-900 shadow-[0_0_0_4px_rgba(255,255,255,1)] z-10"></div>
              
              <div className={`ml-14 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pl-16' : 'md:pr-16 text-left md:text-right'}`}>
                <span className="inline-block px-3 py-1 mb-4 rounded-full bg-gray-100 text-gray-600 font-bold tracking-widest text-xs uppercase">{event.year}</span>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{event.title}</h3>
                <p className="text-gray-500 leading-relaxed font-light">{event.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- 新增：高级感底层架构法则 (Principles) ---
const Principles = () => {
  const rules = [
    { 
      num: "01", 
      title: "第一性原理", 
      desc: "剥离事物表象，直击底层物理与商业逻辑，从根本上重构系统架构与业务模型。" 
    },
    { 
      num: "02", 
      title: "数据信仰", 
      desc: "消除感性认知与情绪偏差，让极度理性的算法与数据驱动每一个战略级决策。" 
    },
    { 
      num: "03", 
      title: "长期主义", 
      desc: "摒弃短期博弈，以十年为尺，在科技与人文的交汇点上坚持做难而正确的事。" 
    }
  ];

  return (
    <section id="principles" className="py-24 px-6 md:px-16 max-w-7xl mx-auto border-t border-gray-200/50">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="mb-16 text-center md:text-left"
      >
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tight">底层架构法则</h2>
        <p className="text-gray-500 font-medium tracking-widest uppercase">Operating Principles</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {rules.map((rule, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            className="group p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500"
          >
            <div className="text-5xl font-black text-gray-100 mb-6 group-hover:text-blue-500/20 transition-colors duration-500">{rule.num}</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{rule.title}</h3>
            <p className="text-gray-500 leading-relaxed font-light">{rule.desc}</p>
            <div className="w-8 h-1 bg-gray-200 mt-8 group-hover:w-16 group-hover:bg-blue-500 transition-all duration-500"></div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Philosophy = () => (
  <section id="philosophy" className="py-32 px-6 md:px-16 max-w-7xl mx-auto text-center border-t border-gray-200/50 mt-12">
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1 }}
    >
      <h2 className="text-3xl md:text-5xl font-light text-gray-900 leading-relaxed max-w-4xl mx-auto">
        "真正的创新不发生于舒适区，<br/>
        而诞生于不同<span className="font-bold">学科、认知与行业</span>的边缘交叉地带。"
      </h2>
      <div className="mt-12 flex items-center justify-center gap-4">
        <div className="w-12 h-[1px] bg-gray-400"></div>
        <span className="text-gray-500 font-bold tracking-widest uppercase text-sm">Chen Zhengfa</span>
        <div className="w-12 h-[1px] bg-gray-400"></div>
      </div>
    </motion.div>
  </section>
);

const Footer = () => (
  <footer className="bg-gray-900 text-white pt-24 pb-8 px-6 md:px-16 mt-20">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 mb-20">
        {/* 品牌宣言 */}
        <div className="md:col-span-5">
          <h3 className="text-2xl font-black tracking-[0.2em] mb-6 text-white uppercase">Chen Zhengfa</h3>
          <p className="text-gray-400 font-light leading-relaxed text-sm max-w-sm">
            跨界精英 <span className="mx-2">·</span> 商业领袖 <span className="mx-2">·</span> 硬核极客<br/><br/>
            在不同的维度中自由穿梭，致力于将极致的工程思维与深厚的人文关怀完美结合。
          </p>
        </div>
        
        {/* 站点导航目录 */}
        <div className="md:col-span-2">
          <h4 className="text-gray-500 font-bold tracking-widest text-xs uppercase mb-6">Directory</h4>
          <ul className="space-y-4 text-sm font-light text-gray-300">
            <li><a href="#about" className="hover:text-white transition-colors">起源 (Origin)</a></li>
            <li><a href="#roles" className="hover:text-white transition-colors">图谱 (Ecosystem)</a></li>
            <li><a href="#chronology" className="hover:text-white transition-colors">演进 (Chronology)</a></li>
            <li><a href="#principles" className="hover:text-white transition-colors">架构 (Principles)</a></li>
            <li><a href="#philosophy" className="hover:text-white transition-colors">哲学 (Philosophy)</a></li>
          </ul>
        </div>

        {/* 社交链接 */}
        <div className="md:col-span-2">
          <h4 className="text-gray-500 font-bold tracking-widest text-xs uppercase mb-6">Connect</h4>
          <ul className="space-y-4 text-sm font-light text-gray-300">
            <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Twitter / X</a></li>
            <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Email</a></li>
          </ul>
        </div>

        {/* 全球分布 */}
        <div className="md:col-span-3">
          <h4 className="text-gray-500 font-bold tracking-widest text-xs uppercase mb-6">Global Presence</h4>
          <ul className="space-y-4 text-sm font-light text-gray-400">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Beijing, CN
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> New York, US
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-orange-500"></span> Singapore, SG
            </li>
          </ul>
        </div>
      </div>
      
      {/* 版权与次要链接 */}
      <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-light text-gray-500 tracking-wider">
        <p>© {new Date().getFullYear()} CHEN ZHENGFA. All Rights Reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gray-300 transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

const App = () => {
  return (
    <div className="bg-gray-50 min-h-screen text-gray-900 font-sans selection:bg-blue-200 selection:text-blue-900">
      <Navbar />
      <Hero />
      <BentoGrid />
      <Chronology />
      <Principles />
      <Philosophy />
      <Footer />
    </div>
  );
};

const root = createRoot(document.getElementById('root'));
root.render(<App />);