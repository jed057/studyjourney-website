import {
  ArrowDown,
  ArrowUpRight,
  BarChart3,
  Check,
  Cloud,
  Headphones,
  Plug,
  Smartphone,
  Users,
} from 'lucide-react';
import { SiteFooter, SiteNav } from '../components/Layout';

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

export default function Xuecheng() {
  return (
    <main className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <SiteNav active="xuecheng" />

      <section className="hero container" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> 家庭学习编排工具</div>
          <h1>让每一次学习<br /><span>都被看见</span></h1>
          <p>
            为家庭设计的 K12 音视频学习计划工具：家长导入自己的学习内容，为孩子编排每日任务，
            支持多孩档案与多设备同步，学习进度一目了然。
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#how">
              看看能做什么 <ArrowDown size={17} />
            </a>
            <a className="button button-light" href="#advanced">
              进阶用法（MCP / Buddy）
            </a>
          </div>
          <div className="hero-note"><Check size={15} /> Android 8.0+ · 应用内自动更新</div>
        </div>
        <div className="hero-art" aria-label="学习进度预览" role="img">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="phone-card">
            <div className="phone-top"><span>今日学习</span><span className="orange-pill">周三</span></div>
            <div className="progress-ring"><strong>72</strong><small>%</small><span>今日完成</span></div>
            <div className="progress-bar"><span /></div>
            <div className="mini-task">
              <span className="task-icon"><Headphones size={14} /></span>
              <div><b>英语听力 · 第 12 集</b><small>已完成 18 分钟</small></div>
              <Check size={16} />
            </div>
            <div className="mini-task active-task">
              <span className="task-icon"><BarChart3 size={14} /></span>
              <div><b>数学思维 · 每日一练</b><small>等待开始</small></div>
              <ArrowUpRight size={16} />
            </div>
          </div>
          <div className="floating-card floating-child">
            <span className="avatar">小</span>
            <div><b>小朋友</b><small>连续学习 7 天</small></div>
            <span className="streak">7</span>
          </div>
          <div className="floating-card floating-cloud"><Cloud size={17} /><span>已同步</span></div>
        </div>
      </section>

      <section className="trust-row container">
        <span>家长编排</span><i /> <span>孩子学习</span><i /> <span>多端同步</span><i /> <span>进度可见</span>
      </section>

      <section className="features-section container" id="features">
        <div className="section-heading">
          <div>
            <p className="kicker">简单，专注，有陪伴</p>
            <h2>把学习计划，<br /><span>变成每天的小成就。</span></h2>
          </div>
          <p className="section-intro">从内容到计划，从执行到反馈，学橙让家庭学习的每一个环节都清晰可见。</p>
        </div>
        <div className="feature-grid">
          {features.map(({ icon: Icon, number, title, text, className }) => (
            <article className={`feature-card ${className}`} key={number}>
              <div className="feature-top">
                <span className="feature-icon"><Icon size={22} /></span>
                <span className="feature-number">{number}</span>
              </div>
              <div><h3>{title}</h3><p>{text}</p></div>
              <ArrowUpRight className="feature-arrow" size={19} />
            </article>
          ))}
        </div>
      </section>


      {/* 三步上手（2026-12-08） */}
      <section className="steps-section container" id="how">
        <div className="section-heading">
          <div>
            <p className="kicker">怎么用</p>
            <h2>三步，<br /><span>今晚就能开始。</span></h2>
          </div>
          <p className="section-intro">不需要买课，不需要重新找内容。用你手上已经有的音频和视频。</p>
        </div>
        <ol className="steps-list">
          <li className="step-card">
            <span className="step-no">01</span>
            <h3>导入内容</h3>
            <p>从平板本地或百度网盘选文件，按专辑分组。英语听力、网课录播、钢琴示范，都行。</p>
          </li>
          <li className="step-card">
            <span className="step-no">02</span>
            <h3>编排任务</h3>
            <p>选每周几、连续几天或指定日期，设定每天时长，任务会自动拆到每一天。</p>
          </li>
          <li className="step-card">
            <span className="step-no">03</span>
            <h3>孩子执行</h3>
            <p>平板上打开就能跟着做，进度实时同步；家长在手机上看到完成情况和时长。</p>
          </li>
        </ol>
      </section>

      {/* 进阶：MCP 连接器 + Buddy 应用（2026-12 新增） */}
      <section className="advanced-section container" id="advanced">
        <div className="section-heading">
          <div>
            <p className="kicker">不只是 App</p>
            <h2>让 AI 助手，<br /><span>直接帮你把任务排好。</span></h2>
          </div>
          <p className="section-intro">
            如果你在用 WorkBuddy 这类 AI 工作台，可以把学橙接进去：说一句话，任务、专辑、每日计划自动生成，
            不用再一个个点。
          </p>
        </div>
        <div className="advanced-grid">
          <article className="advanced-card">
            <span className="feature-icon"><Plug size={20} /></span>
            <span className="advanced-tag">已上线</span>
            <h3>MCP 连接器</h3>
            <p>
              在 WorkBuddy 中连接学橙，支持创建任务、排期、导入专辑、生成学习计划。
              连接器走标准 OAuth 授权，登录一次即可，随时在后台撤销。
            </p>
            <ul className="advanced-list">
              <li><Check size={14} /> 一句话创建单次 / 每周 / 连续任务</li>
              <li><Check size={14} /> 自动把专辑资源分配到每天</li>
              <li><Check size={14} /> 查询今日进度与完成情况</li>
            </ul>
          </article>
          <article className="advanced-card">
            <span className="feature-icon feature-icon-app"><img src="/app-icon.png" alt="学橙" width={43} height={43} /></span>
            <span className="advanced-tag">已上线</span>
            <h3>学橙家长任务助手</h3>
            <p className="advanced-sub">Buddy 应用 · WorkBuddy</p>
            <p>
              把家里的音视频变成孩子每天的任务，自动追踪完成情况，家长随时掌握进度。
              在对话框里说需求，计划直接落到孩子的任务表上。
            </p>
            <figure className="advanced-shot">
              <img src="/buddy-app.png" alt="学橙家长任务助手 · Buddy 应用界面截图" loading="lazy" />
            </figure>
            <a
              className="advanced-link"
              href="https://www.workbuddy.cn/share/asset/buddy?extra_from=pc&resource_type=link&shareCode=ca261226gLIy1MYu5IbvWhvDXcG4Iv&share_way=link&sig=ccpkPAwslLlqH1Vz"
              target="_blank"
              rel="noreferrer"
            >
              在 WorkBuddy 打开 <ArrowUpRight size={14} />
            </a>
          </article>
        </div>
      </section>


      {/* 常见问题（2026-12-08） */}
      <section className="faq-section container" id="faq">
        <div className="section-heading">
          <div>
            <p className="kicker">常见问题</p>
            <h2>你可能想问</h2>
          </div>
        </div>
        <div className="faq-list">
          <details className="faq-item">
            <summary>内容从哪里来？要另外买课吗？</summary>
            <p>不需要。学橙不含内容，只用你自己导入的音频和视频——教材配套音频、网课录像、家里已有的任何学习材料。</p>
          </details>
          <details className="faq-item">
            <summary>孩子能自己改任务吗？</summary>
            <p>不能。编排与修改只在家长端，孩子端只做执行与查看，避免边学边改。</p>
          </details>
          <details className="faq-item">
            <summary>可以几台设备？</summary>
            <p>免费版 1 台；家庭会员 3 台，家长手机和平板可以同时在线，进度互通。</p>
          </details>
          <details className="faq-item">
            <summary>没网能用吗？</summary>
            <p>已下载的内容可以离线播放；编排和跨设备同步需要联网。百度网盘来源的内容首次播放需要下载到本机。</p>
          </details>
          <details className="faq-item">
            <summary>家庭会员多少钱？</summary>
            <p>198 元/年。当前内测阶段，支付功能尚未开放，可以用兑换码激活。</p>
          </details>
        </div>
      </section>

      <section className="docs-section container" id="docs">
        <div className="docs-card">
          <div>
            <p className="kicker">需要了解更多？</p>
            <h2>官方文档</h2>
            <p className="docs-description">关于服务与隐私，我们把重要的内容都写清楚。</p>
          </div>
          <div className="docs-links">
            <a href="/legal/学橙服务使用协议.md">《学橙服务使用协议》 <ArrowUpRight size={16} /></a>
            <a href="/legal/学橙隐私保护政策.md">《学橙隐私保护政策》 <ArrowUpRight size={16} /></a>
            <a href="/legal/学橙儿童隐私保护政策.md">《学橙儿童隐私保护政策》 <ArrowUpRight size={16} /></a>
          </div>
        </div>
      </section>

      {/* 2026-12-25 公安备案期间暂停 APK 下载区，备案完成后再恢复 */}

      <SiteFooter />
    </main>
  );
}
