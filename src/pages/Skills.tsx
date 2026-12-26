import { ArrowUpRight } from 'lucide-react';
import { SiteFooter, SiteNav } from '../components/Layout';

/**
 * 学橙技能（2026-12-26 上线）
 *
 * 技能同时在 WorkBuddy 技能市场与 SkillPay 商店发布，两边并不完全一一对应：
 *  - 有 workbuddy 链接：可在 WorkBuddy 打开并安装
 *  - 有 skillpay：SkillPay 商品号（P 开头），通过支持 SkillPay 的 Agent 购买并安装
 */
type Skill = {
  key: string;
  /** 技能自己的图标（/public/icons 下的 svg） */
  icon: string;
  title: string;
  text: string;
  workbuddy?: string;
  skillpay?: string;
};

const skills: Skill[] = [
  {
    key: 'all-a-median',
    icon: '/icons/skill-880009.svg',
    title: '2000 起全 A 中位指数真实版',
    text: '从通达信同源官方数据包自行取数，用统一算法补齐 880009 全 A 中位指数 2000 年以来的历史，与上证指数对齐并给出一张可缩放的 HTML 图，自动识别并标注厂商的人为修正。',
    workbuddy: 'https://www.workbuddy.cn/share/asset?shareCode=8uTkjrx1Se2sQWailiGXxF&sig=F2MzyUjOqy2aAjqY',
    skillpay: 'P0806000219824989',
  },
  {
    key: 'rps-matrix',
    icon: '/icons/skill-rps.svg',
    title: 'A 股板块 RPS 轮动矩阵',
    text: '生成 A 股板块 RPS 轮动最近一个月的 TOP25 矩阵图，按锁定算法与统一标准更新板块池。只做板块排名，不做个股选股。',
    workbuddy: 'https://www.workbuddy.cn/share/asset?shareCode=LsMmgopnfQkfNl3jgJGEtS&sig=l5kbAfxkJHJQ_FaJ',
    skillpay: 'P0806000217829732',
  },
  {
    key: 'margin-balance',
    icon: '/icons/skill-margin.svg',
    title: '融资余额与指数双轴关系图',
    text: '把全市场融资余额、融资买入额占成交比例做成两张联动图，右轴叠加指数真实 K 线的 OHLC，两图缩放与悬停同步。负责取数、单位换算与多源对齐，不插值、不编造数据点。',
    workbuddy: 'https://www.workbuddy.cn/share/asset?shareCode=uGKWcuzYShjWgZ3WjFkV69&sig=MnNq4RQQ78Iwk-gG',
    skillpay: 'P0806000217825179',
  },
  {
    key: 'housing-turning-point',
    icon: '/icons/skill-housing.svg',
    title: '楼市拐点监测',
    text: '用购买力框架双向监测楼市拐点：房价涨跌、买卖时机、触底见顶、城市顺序、政策有效性。内置原创数据算法、16 类数据源与城市级取数阶梯，可输出研报。',
    workbuddy: 'https://www.workbuddy.cn/share/asset?shareCode=b9lYs7IFxWV2PDSESNrOON&sig=5JtI_RR2q8GMGEQF',
    skillpay: 'P0806000217831122',
  },
  {
    key: 'etf-shares',
    icon: '/icons/skill-etf.svg',
    title: '汪汪队 ETF 份额跟踪',
    text: '基于交易所公开的 ETF 份额变化，跟踪六只核心宽基 ETF 的大资金申赎代理指标：支持日度跟踪、区间统计，以及份额与上证指数的长周期双轴图、散点回归与相关性分析。',
    workbuddy: 'https://www.workbuddy.cn/share/asset?shareCode=tpnRzQ8h2xjT8e4lZMAvfB&sig=Pcy9hH5pQcVk8uum',
  },
  {
    key: 'h3-image',
    icon: '/icons/skill-h3.svg',
    title: 'H3-Image 写真复刻提示词套件',
    text: '一组用于 AI 图像的写真复刻提示词套件。',
    skillpay: 'P0806000215847322',
  },
];

export default function Skills() {
  return (
    <main className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <SiteNav active="skills" />

      <section className="page-hero container" id="top">
        <div className="eyebrow"><span className="eyebrow-dot" /> 学橙技能 · WorkBuddy &amp; SkillPay</div>
        <h1>
          把我们的日常工具，<br />
          <span>做成 AI 能直接用的技能。</span>
        </h1>
        <p>
          平时自己用的分析工具，我们把它做成 WorkBuddy 技能：装上之后，跟 AI 说一句话，
          它就按固定口径把数据取全、把图做好。
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#list">看看有哪些技能</a>
          <a className="button button-light" href="#how">怎么安装</a>
        </div>
      </section>

      <section className="skills-section container" id="list">
        <div className="section-heading section-heading-row">
          <div>
            <p className="kicker">技能清单</p>
            <h2>已上线的技能</h2>
          </div>
          <span className="section-count">{skills.length} 个</span>
        </div>
        <div className="skills-grid">
          {skills.map(({ key, icon, title, text, workbuddy, skillpay }) => (
            <article className="skill-card" key={key}>
              <div className="skill-head">
                <img className="skill-icon" src={icon} alt="" width={43} height={43} loading="lazy" />
                <div className="skill-tags">
                  {workbuddy ? <span className="skill-tag">WorkBuddy</span> : null}
                  {skillpay ? <span className="skill-tag is-pay">SkillPay</span> : null}
                </div>
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <div className="skill-actions">
                {workbuddy ? (
                  <a className="skill-link" href={workbuddy} target="_blank" rel="noreferrer">
                    在 WorkBuddy 打开 <ArrowUpRight size={14} />
                  </a>
                ) : null}
                {skillpay ? <span className="skill-id">SkillPay · {skillpay}</span> : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="skills-how container" id="how">
        <div className="section-heading">
          <div>
            <p className="kicker">怎么用</p>
            <h2>装一次，<br /><span>之后一句话就出结果。</span></h2>
          </div>
          <p className="section-intro">两种安装方式，取决于你的 Agent 支持哪一种。</p>
        </div>
        <ol className="steps-list">
          <li className="step-card">
            <span className="step-no">01</span>
            <h3>WorkBuddy 安装</h3>
            <p>点开上面的「在 WorkBuddy 打开」，在技能页安装即可，之后在对话里直接用自然语言提需求。</p>
          </li>
          <li className="step-card">
            <span className="step-no">02</span>
            <h3>SkillPay 购买</h3>
            <p>
              支持 SkillPay 的 Agent 里，按官方说明完成购买与安装（
              <a className="skill-inline-link" href="https://skillpay.alipay.com/userguide.md" target="_blank" rel="noreferrer">官方安装说明</a>
              ），付款由本人在支付宝完成。
            </p>
          </li>
          <li className="step-card">
            <span className="step-no">03</span>
            <h3>直接提问</h3>
            <p>装好后说一句「更新到最新交易日」「画一张板块 RPS 矩阵」，技能会按固定口径取数、出图。</p>
          </li>
        </ol>
      </section>

      <SiteFooter />
    </main>
  );
}
