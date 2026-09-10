import {
  ArrowDown,
  ArrowUpRight,
  BarChart3,
  Check,
  Cloud,
  Download,
  Headphones,
  Menu,
  Moon,
  Smartphone,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { useState } from 'react';

const features = [
  {
    icon: Users,
    number: '01',
    title: '家庭多孩',
    text: '一个家长账号管理多个孩子档案，任务、进度各自独立，互不干扰。',
    className: 'feature-tall',
  },
  {
    icon: Headphones,
    number: '02',
    title: '自备内容编排',
    text: '从本地或百度网盘导入音视频，按专辑组织，每日计划自动拆解。',
    className: '',
  },
  {
    icon: Smartphone,
    number: '03',
    title: '多端同步',
    text: '家长手机编排，学习平板执行；进度断点跨设备无缝衔接。',
    className: 'feature-tall',
  },
  {
    icon: BarChart3,
    number: '04',
    title: '学习报告',
    text: '按时长、任务与趋势呈现学习情况（家庭会员解锁 30 天趋势）。',
    className: '',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const savedMode = window.localStorage.getItem('studyjourney-theme');
    return savedMode ? savedMode === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  const closeMenu = () => setMenuOpen(false);
  const toggleDarkMode = () => {
    setDarkMode((currentMode) => {
      const nextMode = !currentMode;
      window.localStorage.setItem('studyjourney-theme', nextMode ? 'dark' : 'light');
      return nextMode;
    });
  };

  return (
    <main className={`site-shell ${darkMode ? 'theme-dark' : ''}`}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <nav className="nav container" aria-label="主导航">
        <a className="brand" href="#top" onClick={closeMenu}>
          <span className="brand-mark"><span /></span>
          <span>学橙<em>StudyJourney</em></span>
        </a>
        <div className="nav-tools">
          <button className="theme-toggle" type="button" aria-label={darkMode ? '切换到浅色模式' : '切换到深色模式'} onClick={toggleDarkMode}>
            {darkMode ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button className="menu-button" type="button" aria-label="打开菜单" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          <a href="#features" onClick={closeMenu}>为什么学橙</a>
          <a href="#docs" onClick={closeMenu}>官方文档</a>
          <a className="nav-download" href="https://【你的域名】/download/studyjourney-latest.apk" onClick={closeMenu}>
            <Download size={16} /> 下载 App
          </a>
        </div>
      </nav>

      <section className="hero container" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> 家庭学习编排工具</div>
          <h1>让每一次学习<br /><span>都被看见</span></h1>
          <p>为家庭设计的 K12 音视频学习计划工具：家长导入自己的学习内容，为孩子编排每日任务，支持多孩档案与多设备同步，学习进度一目了然。</p>
          <div className="hero-actions">
            <a className="button button-primary" href="https://【你的域名】/download/studyjourney-latest.apk">
              <Download size={18} /> 下载 Android 版
            </a>
            <a className="button button-light" href="#faq">了解家庭会员 <ArrowDown size={17} /></a>
          </div>
          <div className="hero-note"><Check size={15} /> Android 8.0+ · 自有签名 APK · 应用内自动更新</div>
        </div>
        <div className="hero-art" aria-label="学习进度预览" role="img">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="phone-card">
            <div className="phone-top"><span>今日学习</span><span className="orange-pill">周三</span></div>
            <div className="progress-ring"><strong>72</strong><small>%</small><span>今日完成</span></div>
            <div className="progress-bar"><span /></div>
            <div className="mini-task"><span className="task-icon"><Headphones size={14} /></span><div><b>英语听力 · 第 12 集</b><small>已完成 18 分钟</small></div><Check size={16} /></div>
            <div className="mini-task active-task"><span className="task-icon"><BarChart3 size={14} /></span><div><b>数学思维 · 每日一练</b><small>等待开始</small></div><ArrowUpRight size={16} /></div>
          </div>
          <div className="floating-card floating-child"><span className="avatar">小</span><div><b>小朋友</b><small>连续学习 7 天</small></div><span className="streak">7</span></div>
          <div className="floating-card floating-cloud"><Cloud size={17} /><span>已同步</span></div>
        </div>
      </section>

      <section className="trust-row container"><span>家长编排</span><i /> <span>孩子学习</span><i /> <span>多端同步</span><i /> <span>进度可见</span></section>

      <section className="features-section container" id="features">
        <div className="section-heading"><div><p className="kicker">简单，专注，有陪伴</p><h2>把学习计划，<br /><span>变成每天的小成就。</span></h2></div><p className="section-intro">从内容到计划，从执行到反馈，学橙让家庭学习的每一个环节都清晰可见。</p></div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, number, title, text, className }) => (
            <article className={`feature-card ${className}`} key={number}>
              <div className="feature-top"><span className="feature-icon"><Icon size={22} /></span><span className="feature-number">{number}</span></div>
              <div><h3>{title}</h3><p>{text}</p></div>
              <ArrowUpRight className="feature-arrow" size={19} />
            </article>
          ))}
        </div>
      </section>

      <section className="docs-section container" id="docs">
        <div className="docs-card"><div><p className="kicker">需要了解更多？</p><h2>官方文档</h2><p className="docs-description">关于服务与隐私，我们把重要的内容都写清楚。</p></div><div className="docs-links"><a href="https://【你的域名】/legal/学橙服务使用协议.md">《学橙服务使用协议》 <ArrowUpRight size={16} /></a><a href="https://【你的域名】/legal/学橙隐私保护政策.md">《学橙隐私保护政策》 <ArrowUpRight size={16} /></a><a href="https://【你的域名】/legal/学橙儿童隐私保护政策.md">《学橙儿童隐私保护政策》 <ArrowUpRight size={16} /></a></div></div>
      </section>

      <footer className="footer container" id="faq">
        <div className="footer-brand"><a className="brand" href="#top"><span className="brand-mark"><span /></span><span>学橙<em>StudyJourney</em></span></a><p>让每一次学习都被看见</p></div>
        <div className="membership"><span>家庭会员</span><strong>¥198<small>/年</small></strong><p>多孩档案 · 多设备同步 · 30 天趋势报告<br />（当前内测，支付功能即将上线）</p></div>
        <div className="footer-bottom"><span>联系与反馈：support@studyjourney.cn</span><span>© 2026 学橙 · 让每一次学习都被看见</span></div>
      </footer>
    </main>
  );
}

export default App;
