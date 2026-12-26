import { ArrowDown, BarChart3, Check, FileSpreadsheet, Sparkles } from 'lucide-react';
import { SiteFooter, SiteNav } from '../components/Layout';

const dataPoints = [
  {
    icon: BarChart3,
    title: '录取分数线',
    text: '2024—2026 年「5+2」区域中考第二批次录取分数线、位次与平均分。',
  },
  {
    icon: FileSpreadsheet,
    title: '招生计划',
    text: '2023—2026 年普通高中与职普融通招生计划：统招、调剂、指标到校与项目班。',
  },
  {
    icon: Sparkles,
    title: '一分一段',
    text: '成都市中考一分一段表，用位次而不是分数来判断所处位置。',
  },
];

export default function ParentCheck() {
  return (
    <main className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <SiteNav active="parent-check" />

      <section className="page-hero container" id="top">
        <div className="eyebrow"><span className="eyebrow-dot" /> 学橙家长查 · 微信小程序</div>
        <h1>
          成都中考志愿，<br />
          <span>先看清位次。</span>
        </h1>
        <p>
          把成都市教育考试院每年公布的录取分数线、招生计划与一分一段，整理成能查的表格。
          按孩子的分数和偏好，看看哪些学校是可以填的。
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#qr">
            查看小程序码 <ArrowDown size={17} />
          </a>
          <a className="button button-light" href="#data">
            数据从哪里来
          </a>
        </div>
        <div className="hero-note"><Check size={15} /> 微信小程序 · 打开即用，无需安装</div>
      </section>

      <section className="pc-qr-section container" id="qr">
        <div className="pc-qr-card">
          <img src="/parent-check-qr.png" alt="学橙家长查 微信小程序码" width={430} height={430} loading="lazy" />
          <div>
            <p className="kicker">怎么用</p>
            <h2>微信扫码，直接打开</h2>
            <p>用微信扫左边的码，进入小程序「学橙家长查」（原名「成都升学」）。</p>
            <ul className="pc-list">
              <li><Check size={14} /> 输入分数，按学校与录取位次对照</li>
              <li><Check size={14} /> 普通高中 / 职普融通分开查看</li>
              <li><Check size={14} /> 录取数据逐年标注年份，来源为官方公开材料</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="pc-data-section container" id="data">
        <div className="section-heading">
          <div>
            <p className="kicker">数据讲来源</p>
            <h2>只用公开、可追溯的数据</h2>
          </div>
          <p className="section-intro">所有数据整理自成都市教育考试院公开发布的内容，并标注对应年份。</p>
        </div>
        <div className="pc-data-grid">
          {dataPoints.map(({ icon: Icon, title, text }) => (
            <article className="pc-data-card" key={title}>
              <span className="feature-icon"><Icon size={20} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
        <p className="pc-note">
          免责声明：小程序内容仅作志愿填报参考，不构成录取预测；招生政策与计划请以当年官方公告为准。
        </p>
      </section>

      <SiteFooter />
    </main>
  );
}
