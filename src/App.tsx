/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ArrowUpRight, 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  ChevronRight, 
  Briefcase, 
  Code, 
  User, 
  Heart,
  Instagram,
  Twitter,
  ArrowLeft
} from "lucide-react";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate, useLocation } from "react-router-dom";

// --- Types ---
interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  description: string;
  gallery: string[];
}

interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
}

// --- Data ---
const PROJECTS: Project[] = [
  {
    id: 3,
    title: "驴充充App升级项目",
    category: "移动端 / 系统升级",
    image: "/covers/project-lvchongchong-cover.jpg",
    description: "深度参与用户调研并主导核心页面改版；优化汽车充电链路，提升用户活跃度28.64%及满意度48.92%，并利用AIGC辅助品牌视觉强化。",
    gallery: [
      "/covers/lvchongchong/01.png",
      "/covers/lvchongchong/02.png",
      "/covers/lvchongchong/03.png",
      "/covers/lvchongchong/04.png",
      "/covers/lvchongchong/05.png",
      "/covers/lvchongchong/06.png",
      "/covers/lvchongchong/07.png",
      "/covers/lvchongchong/08.png",
      "/covers/lvchongchong/09.png",
      "/covers/lvchongchong/10.png",
      "/covers/lvchongchong/11.png",
      "/covers/lvchongchong/12.png",
      "/covers/lvchongchong/13.png",
      "/covers/lvchongchong/14.png",
      "/covers/lvchongchong/15.png"
    ]
  },
  {
    id: 2,
    title: "叮咚买菜运营活动",
    category: "运营设计 / 游戏UI",
    image: "/covers/project-dingdong-cover.jpg",
    description: "主导运营游戏的创意构思与视觉风格定义，完成包括主界面、任务、签到等核心界面的UI设计，确保功能性与视觉体验的高度统一。",
    gallery: [
      "/covers/dingdong/01.png",
      "/covers/dingdong/02.png",
      "/covers/dingdong/03.png",
      "/covers/dingdong/04.png",
      "/covers/dingdong/05.png",
      "/covers/dingdong/06.png",
      "/covers/dingdong/07.png"
    ]
  }
];

const EXPERIENCES: Experience[] = [
  {
    company: "上海壹佰米网络科技有限公司",
    role: "UI/UX设计师",
    period: "2025.02 - 2026.02",
    description: "负责团队设计需求及内宣创意设计（主KV、H5、活动海报）；协助品牌视觉把控与风格定义，沉淀设计方法并构建可复用设计资产。"
  },
  {
    company: "驴充充物联网科技有限公司",
    role: "UI/UX设计师",
    period: "2023.03 - 2025.01",
    description: "主导充电链路优化与产品迭代落地；通过竞品分析重塑视觉体验，优化交互与信息架构；维护统一的视觉设计系统与多终端组件规范。"
  }
];

// --- Components ---

const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-12 md:mb-20">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <span className="text-xs font-mono uppercase tracking-[0.3em] text-black/40 mb-4 block">
        {subtitle || "Section"}
      </span>
      <h2 className="text-4xl md:text-6xl font-display font-medium tracking-tight text-black">
        {title}
      </h2>
    </motion.div>
  </div>
);

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      requestAnimationFrame(() => {
        const el = document.getElementById(id);
        if (el) {
          const y = el.getBoundingClientRect().top + window.scrollY;
          window.scrollTo(0, y);
        }
      });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
};

const HomePage = () => {
  return (
    <div className="relative min-h-screen font-sans selection:bg-black selection:text-white bg-[#fdfdfd] text-[#1a1a1a]">
      <div className="grainy-overlay" />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-display font-bold tracking-tighter"
        >
          UI/UX
        </motion.div>
        <div className="flex gap-8 text-xs font-mono uppercase tracking-widest text-black/60">
          {[
            { label: "作品集", id: "work" },
            { label: "关于我", id: "about" },
            { label: "联系我", id: "contact" }
          ].map((item) => (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              whileHover={{ y: -2, color: "#000" }}
              className="transition-colors"
            >
              {item.label}
            </motion.a>
          ))}
        </div>
      </nav>

      {/* Hero Section — soft arc + grain (ref style) */}
      <section className="relative h-screen flex flex-col items-center justify-center px-6 md:px-20 overflow-hidden bg-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="hero-ref-arc" aria-hidden />
          <div className="hero-ref-arc-inner" aria-hidden />
          <div className="hero-ref-blob" aria-hidden />
        </div>

        {/* Dot cluster — top right */}
        <div
          className="absolute top-28 right-6 md:right-16 z-20 flex flex-wrap justify-end gap-x-1.5 gap-y-1.5 w-12"
          aria-hidden
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="block size-1.5 shrink-0 rounded-full bg-black/75" />
          ))}
        </div>

        {/* Dot pattern — bottom left */}
        <div className="absolute bottom-24 left-6 md:left-14 z-20 size-28" aria-hidden>
          <span className="absolute left-0 top-0 size-1 rounded-full bg-black/70" />
          <span className="absolute left-3 top-2 size-1.5 rounded-full bg-black/65" />
          <span className="absolute left-6 top-0 size-1 rounded-full bg-black/55" />
          <span className="absolute left-9 top-3 size-1 rounded-full bg-black/60" />
          <span className="absolute left-1 top-6 size-1.5 rounded-full bg-black/50" />
          <span className="absolute left-5 top-8 size-1 rounded-full bg-black/65" />
          <span className="absolute left-10 top-7 size-2 rounded-full bg-black/45" />
          <span className="absolute left-14 top-5 size-1 rounded-full bg-black/55" />
          <span className="absolute left-3 top-12 size-1 rounded-full bg-black/40" />
          <span className="absolute left-8 top-14 size-1.5 rounded-full bg-black/55" />
          <span className="absolute left-12 top-16 size-1 rounded-full bg-black/50" />
          <span className="absolute left-16 top-12 size-1.5 rounded-full bg-black/40" />
        </div>

        <div className="absolute top-10 left-1/2 z-20 -translate-x-1/2 text-[10px] font-mono tracking-[0.35em] text-black/45">
          ID . 2026
        </div>
        <div className="absolute bottom-10 left-1/2 z-20 -translate-x-1/2 text-center text-[10px] font-mono tracking-[0.35em] text-black/45">
          VOL . 1
          <br />
          UI / UX PORTFOLIO
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <span className="mb-8 block text-[11px] font-mono uppercase tracking-[0.55em] text-black/50 md:text-xs">
              WELCOME TO MY
            </span>
            <div className="relative mb-8">
              <h1 className="hero-portfolio-title text-[15vw] font-display font-black uppercase leading-[0.82] tracking-tighter text-[#111] md:text-[11.5vw]">
                PORTF<span className="text-blur">O</span>LIO
              </h1>
            </div>
            <p className="font-serif text-lg italic text-black/55 md:text-xl">
              郑宏彬 (Zheng Hongbin)
            </p>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 md:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="关于我" subtitle="About Me" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="aspect-[4/5] bg-black/5 rounded-2xl overflow-hidden relative group"
            >
              <img 
                src="/covers/about/about-me.png"
                alt="Profile" 
                className="w-full h-full object-cover transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
            
            <div className="space-y-8">
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-5 text-2xl md:text-3xl font-light leading-relaxed text-black/80"
              >
                <p>具有3年设计实战经验</p>
                <p>有从0-1的项目落地经验</p>
                <p>具有产品思维和设计能力</p>
                <p>具备从用户洞察到商业落地的完整设计思维</p>
              </motion.div>
              
              <div className="grid grid-cols-2 gap-8 pt-8 border-t border-black/10">
                <div>
                  <h4 className="text-xs font-mono uppercase text-black/40 mb-4">专业领域</h4>
                  <ul className="space-y-2 text-sm text-black/60">
                    <li>UI设计</li>
                    <li>AIGC</li>
                    <li>用户体验</li>
                    <li>视觉设计</li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-mono uppercase text-black/40 mb-4">设计工具</h4>
                  <ul className="space-y-2 text-sm text-black/60">
                    <li>Figma</li>
                    <li>Ps</li>
                    <li>Ae</li>
                    <li>Ai</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-32 px-6 md:px-20 bg-[#f9f9f9]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="职业生涯" subtitle="Work Experience" />
          
          <div className="space-y-0">
            {EXPERIENCES.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group border-b border-black/10 py-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:bg-black/[0.02] transition-colors px-4 -mx-4 rounded-lg"
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12">
                  <span className="text-sm font-mono text-black/40 w-32">{exp.period}</span>
                  <div>
                    <h3 className="text-2xl font-medium group-hover:translate-x-2 transition-transform duration-300 text-black">{exp.company}</h3>
                    <p className="text-black/60">{exp.role}</p>
                  </div>
                </div>
                <p className="max-w-md text-sm text-black/40 leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="work" className="py-32 px-6 md:px-20 bg-white">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="精选作品" subtitle="Project Experience" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {PROJECTS.map((project, index) => (
              <Link
                key={project.id}
                to={`/project/${project.id}`}
                className="group cursor-pointer block"
              >
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-2xl mb-6 bg-black/5">
                    <motion.img
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.6 }}
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-medium mb-1 text-black">{project.title}</h3>
                      <p className="text-sm text-black/40 uppercase tracking-widest font-mono">{project.category}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-black/10 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                      <ArrowUpRight size={18} />
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Beyond Design Section */}
      <section className="py-32 px-6 md:px-20 bg-[#f9f9f9]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader title="多元探索" subtitle="Diverse Exploration" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div className="space-y-4 md:space-y-6">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="group relative rounded-2xl overflow-hidden bg-black/5">
                <motion.img whileHover={{ scale: 1.03 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} src="/covers/exploration/01.png" alt="Life moment 1" className="w-full aspect-[3/4] object-cover transition-all duration-700" referrerPolicy="no-referrer" />
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="group relative rounded-2xl overflow-hidden bg-black/5">
                <motion.img whileHover={{ scale: 1.03 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} src="/covers/exploration/03.png" alt="Life moment 3" className="w-full aspect-[16/10] object-cover transition-all duration-700" referrerPolicy="no-referrer" />
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="group relative rounded-2xl overflow-hidden bg-black/5">
                <motion.img whileHover={{ scale: 1.03 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} src="/covers/exploration/05.png" alt="Life moment 5" className="w-full aspect-[4/5] object-cover transition-all duration-700" referrerPolicy="no-referrer" />
              </motion.div>
            </div>
            <div className="space-y-4 md:space-y-6">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.05 }} className="group relative rounded-2xl overflow-hidden bg-black/5">
                <motion.img whileHover={{ scale: 1.03 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} src="/covers/exploration/02.png" alt="Life moment 2" className="w-full aspect-[16/10] object-cover transition-all duration-700" referrerPolicy="no-referrer" />
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }} className="group relative rounded-2xl overflow-hidden bg-black/5">
                <motion.img whileHover={{ scale: 1.03 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} src="/covers/exploration/04.png" alt="Life moment 4" className="w-full aspect-[3/4] object-cover transition-all duration-700" referrerPolicy="no-referrer" />
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.25 }} className="group relative rounded-2xl overflow-hidden bg-black/5">
                <motion.img whileHover={{ scale: 1.03 }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }} src="/covers/exploration/06.png" alt="Life moment 6" className="w-full aspect-[16/9] object-cover transition-all duration-700" referrerPolicy="no-referrer" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 md:px-20 bg-black text-white rounded-t-[3rem] md:rounded-t-[5rem]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            <div>
              <h2 className="text-5xl md:text-8xl font-display font-black mb-12 uppercase flex flex-col gap-[30px]">
                <span>Thanks</span>
                <span>For</span>
                <span>Watching</span>
              </h2>
              <div className="flex gap-6">
                <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                  <Twitter size={20} />
                </a>
                <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                  <Github size={20} />
                </a>
              </div>
            </div>
            
            <div className="flex flex-col justify-end space-y-12">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-white/40 mb-4">联系我</p>
                <a href="tel:13906938272" className="text-3xl md:text-5xl font-display hover:opacity-60 transition-opacity">
                  13906938272
                </a>
              </div>
              
              <div className="flex justify-between items-end">
                <div className="text-right ml-auto">
                  <p className="text-xs font-mono uppercase tracking-widest text-white/40 mb-2">所在地</p>
                  <p className="text-xl font-display">福建省福州市</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 md:px-20 bg-black text-white/40 text-xs font-mono uppercase tracking-widest flex justify-between border-t border-white/5">
        <p>© 2026 STUDIO. 保留所有权利。</p>
        <p>复杂功能的翻译者</p>
      </footer>
    </div>
  );
};

const ProjectPage = () => {
  const { id } = useParams();
  const project = PROJECTS.find(p => p.id === Number(id));

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fdfdfd]">
        <div className="text-center">
          <h1 className="text-4xl font-display mb-4">项目未找到</h1>
          <Link to="/" className="text-black/60 hover:text-black transition-colors flex items-center gap-2 justify-center">
            <ArrowLeft size={18} /> 返回首页
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen font-sans selection:bg-black selection:text-white bg-[#fdfdfd] text-[#1a1a1a]">
      <div className="grainy-overlay" />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-8 flex justify-between items-center mix-blend-difference invert">
        <Link to="/" className="text-xl font-display font-bold tracking-tighter text-white">
          UI/UX
        </Link>
        <Link to="/" className="text-xs font-mono uppercase tracking-widest text-white/60 hover:text-white transition-colors flex items-center gap-2">
          <ArrowLeft size={14} /> 返回首页
        </Link>
      </nav>

      <main className="pt-32 pb-32 px-6 md:px-20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8">
              <div className="max-w-3xl">
                <span className="text-xs font-mono uppercase tracking-widest text-black/40 mb-4 block">{project.category}</span>
                <h1 className="text-5xl md:text-8xl font-display font-medium tracking-tighter text-black">{project.title}</h1>
              </div>
              <div className="flex flex-col items-end text-right">
                <p className="text-xs font-mono uppercase text-black/30 mb-2">项目年份</p>
                <p className="text-xl font-display">2024 — 2025</p>
              </div>
            </div>
            
            {/* Hero Image */}
            <div className="aspect-[21/9] rounded-3xl overflow-hidden mb-20 bg-black/5">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-20 mb-32">
              <div className="md:col-span-8 space-y-20">
                <section>
                  <h2 className="text-xs font-mono uppercase tracking-widest text-black/40 mb-8">项目概述 / Overview</h2>
                  <p className="text-2xl md:text-4xl font-light leading-tight text-black/80">
                    {project.description}
                  </p>
                </section>

                <section>
                  <h2 className="text-xs font-mono uppercase tracking-widest text-black/40 mb-8">核心挑战 / Challenges</h2>
                  <p className="text-lg text-black/60 leading-relaxed max-w-2xl">
                    在本项目中，我们面临的主要挑战是如何在保持品牌视觉一致性的同时，显著提升用户的交互效率。通过深入的用户调研和多轮的原型迭代，我们最终确定了一套兼顾美学与功能性的解决方案。
                  </p>
                </section>
              </div>

              <div className="md:col-span-4">
                <div className="sticky top-32 space-y-12">
                  <div className="p-8 bg-[#f9f9f9] rounded-3xl border border-black/5">
                    <h3 className="text-xs font-mono uppercase tracking-widest text-black/40 mb-8">项目详情 / Details</h3>
                    <div className="space-y-8">
                      <div>
                        <p className="text-[10px] font-mono uppercase text-black/30 mb-2">角色 / Role</p>
                        <p className="text-sm font-medium">UI/UX 设计师</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-mono uppercase text-black/30 mb-2">服务 / Services</p>
                        <p className="text-sm font-medium">移动端设计, 品牌视觉, AIGC辅助</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-mono uppercase text-black/30 mb-2">工具 / Tools</p>
                        <p className="text-sm font-medium">Figma, ComfyUI, React</p>
                      </div>
                    </div>
                    <button className="w-full mt-12 py-4 bg-black text-white rounded-full font-medium flex items-center justify-center gap-2 group transition-transform active:scale-95">
                      在线预览
                      <ExternalLink size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Sequential Image Gallery */}
            <section className="space-y-8 md:space-y-12">
              <h2 className="text-xs font-mono uppercase tracking-widest text-black/40 mb-12">视觉展示 / Visual Gallery</h2>

              {project.gallery.map((image, index) => (
                <motion.div
                  key={image}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(index * 0.05, 0.3) }}
                  className="rounded-3xl overflow-hidden bg-black/5"
                >
                  <img
                    src={image}
                    alt={`${project.title} 作品图 ${index + 1}`}
                    className="block w-full h-auto"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              ))}
            </section>

            {/* Next Project Link */}
            <section className="mt-40 pt-20 border-t border-black/10">
              <p className="text-xs font-mono uppercase tracking-widest text-black/40 mb-8">下一个项目 / Next Project</p>
              <Link 
                to={`/project/${project.id === 2 ? 3 : 2}`}
                className="text-4xl md:text-7xl font-display font-medium hover:opacity-40 transition-opacity block"
              >
                {project.id === 2 ? "驴充充App升级项目" : "叮咚买菜运营活动"}
              </Link>
              <Link
                to="/#work"
                className="inline-flex items-center gap-2 mt-10 px-6 py-3 rounded-full border border-black/15 text-sm font-medium text-black hover:bg-black hover:text-white transition-colors"
              >
                <ArrowLeft size={18} />
                返回首页
              </Link>
            </section>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 px-6 md:px-20 bg-black text-white/40 text-xs font-mono uppercase tracking-widest flex justify-between border-t border-white/5">
        <p>© 2026 STUDIO. 保留所有权利。</p>
        <p>复杂功能的翻译者</p>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/project/:id" element={<ProjectPage />} />
      </Routes>
    </BrowserRouter>
  );
}
