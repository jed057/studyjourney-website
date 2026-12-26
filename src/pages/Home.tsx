import { ArrowUpRight, BookOpen, Compass, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import { SiteFooter, SiteNav } from '../components/Layout';

/**
 * 产品矩阵（2026-12-08 改版：首页只做工作室介绍，不展开任何单个产品的内容）
 *
 * status:
 *  - live  已上线，可点击进入产品页
 *  - soon  已立项/筹备中，仅展示，不放链接
 *  - more  占位：为后续产品预留，保持视觉完整
 */
type Product = {
  key: string;
  /** 产品自己的图标（图片路径）；没有时回退到 lucide 图标（占位卡用） */
  iconImg?: string;
  icon?: typeof BookOpen;
  title: string;
  subtitle: string;
  text: string;
  status: 'live' | 'soon' | 'more';
  href?: string;
};

const products: Product[] = [
  {
    key: 'xuecheng',
    iconImg: '/app-icon.png',
    title: '学橙',
    subtitle: '家庭学习编排',
    text: '把家里的音视频内容，编排成孩子每天能完成的学习任务。',
    status: 'live',
    href: '/xuecheng/',
  },
  {
    key: 'parent-check',
    iconImg: '/parent-check-icon.png',
    title: '学橙家长查',
    subtitle: '成都中考志愿参考',
    text: '基于成都市教育考试院公开数据，帮家长看清学校与位次。',
    status: 'live',
    href: '/parent-check/',
  },
  {
    key: 'skills',
    iconImg: '/icons/product-skills.svg',
    title: '学橙技能',
    subtitle: 'WorkBuddy · SkillPay',
    text: '把我们的日常分析工具做成 AI 技能：说一句话，数据取全、图做好。',
    status: 'live',
    href: '/skills/',
  },
  {
    key: 'more',
    icon: Compass,
    title: '下一个',
    subtitle: '还在做',
    text: '不一定还是教育工具。只要是我们自己也会用、并且能做得更好的东西。',
    status: 'more',
  },
];

const principles = [
  {
    icon: Sparkles,
    title: '不制造焦虑',
    text: '不卖课、不贩焦虑、不做倒计时。工具应该让人踏实，而不是更紧张。',
  },
  {
    icon: ShieldCheck,
    title: '数据讲来源',
    text: '涉及数据的产品，只用公开、可追溯的官方材料，标注年份，不做预测。',
  },
  {
    icon: Mail,
    title: '小团队，长期做',
    text: '一个人加几个朋友，做能长期维护的东西。有反馈直接发邮件，我们会回。',
  },
];

export default function Home() {
  return (
    <main className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <SiteNav active="home" />

      <section className="studio-hero container" id="top">
        <div className="eyebrow"><span className="eyebrow-dot" /> 成都青羊学橙科技工作室</div>
        <h1>
          做小而专注的工具，<br />
          <span>让日常的事简单一点。</span>
        </h1>
        <p>
          一个成都的独立工作室。我们从孩子的学习开始，之后会做一些别的——
          但都是同一件事：把复杂留给自己，把简单留给用的人。
        </p>
      </section>

      <section className="products-section container" id="products">
        <div className="section-heading section-heading-row">
          <div>
            <p className="kicker">我们在做</p>
            <h2>现在的产品</h2>
          </div>
          <span className="section-count">{products.length} 个 / 持续增加</span>
        </div>
        <div className="product-grid">
          {products.map(({ key, iconImg, icon: Icon, title, subtitle, text, status, href }) => {
            const inner = (
              <>
                <div className="product-head">
                  <span className={`product-icon ${iconImg ? 'has-img' : ''} ${status !== 'live' ? 'is-muted' : ''}`}>
                    {iconImg ? <img src={iconImg} alt="" /> : Icon ? <Icon size={22} /> : null}
                  </span>
                  <span className={`product-tag ${status !== 'live' ? 'is-muted' : ''}`}>
                    {status === 'live' ? '已上线' : status === 'soon' ? '筹备中' : '敬请期待'}
                  </span>
                </div>
                <div>
                  <h3>{title}</h3>
                  <small>{subtitle}</small>
                  <p>{text}</p>
                </div>
                {status === 'live' ? (
                  <span className="product-action">进入产品页 <ArrowUpRight size={15} /></span>
                ) : (
                  <span className="product-action is-muted">
                    {status === 'soon' ? '内容更新中' : '还没定'}
                  </span>
                )}
              </>
            );
            return href ? (
              <a className="product-card" href={href} key={key}>{inner}</a>
            ) : (
              <div className="product-card is-static" key={key}>{inner}</div>
            );
          })}
        </div>
      </section>

      <section className="values-section container" id="about">
        <div className="section-heading">
          <div>
            <p className="kicker">我们在意什么</p>
            <h2>三条不会变的原则</h2>
          </div>
        </div>
        <div className="values-grid">
          {principles.map(({ icon: Icon, title, text }) => (
            <article className="value-card" key={title}>
              <span className="feature-icon"><Icon size={20} /></span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section container" id="contact">
        <div className="contact-card">
          <div>
            <p className="kicker">聊聊</p>
            <h2>用着有问题，或者想一起做点什么</h2>
            <p>产品反馈、合作、或者只是想说两句，都可以直接发邮件。</p>
          </div>
          <a className="button button-primary" href="mailto:support@studyjourney.cn">
            <Mail size={17} /> support@studyjourney.cn
          </a>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
