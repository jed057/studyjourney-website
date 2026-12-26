import { useState } from 'react';
import { Menu, X } from 'lucide-react';

type Page = 'home' | 'xuecheng' | 'parent-check' | 'skills';

const links: { key: Page; href: string; label: string }[] = [
  { key: 'xuecheng', href: '/xuecheng/', label: '学橙' },
  { key: 'parent-check', href: '/parent-check/', label: '学橙家长查' },
  { key: 'skills', href: '/skills/', label: '技能' },
];

export function SiteNav({ active }: { active: Page }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <nav className="nav container" aria-label="主导航">
      <a className="brand" href="/" onClick={close}>
        <span className="brand-mark"><span /></span>
        <span>学橙<em>StudyJourney</em></span>
      </a>
      <button
        className="menu-button"
        type="button"
        aria-label={open ? '关闭菜单' : '打开菜单'}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      <div className={`nav-links ${open ? 'is-open' : ''}`}>
        {links.map((l) => (
          <a
            key={l.key}
            href={l.href}
            onClick={close}
            aria-current={active === l.key ? 'page' : undefined}
            className={active === l.key ? 'is-active' : undefined}
          >
            {l.label}
          </a>
        ))}
        {/* 2026-12-25 公安备案期间暂停 APK 下载入口（备案完成后再恢复） */}
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer container">
      <div className="footer-brand">
        <a className="brand" href="/">
          <span className="brand-mark"><span /></span>
          <span>学橙<em>StudyJourney</em></span>
        </a>
        <p>让每一次学习都被看见</p>
      </div>
      <div className="footer-links">
        <a href="/xuecheng/">学橙</a>
        <a href="/parent-check/">学橙家长查</a>
        <a href="/skills/">技能</a>
        <a href="/#about">关于我们</a>
        <a href="/legal/学橙服务使用协议.md">服务协议</a>
        <a href="/legal/学橙隐私保护政策.md">隐私政策</a>
        <a href="/legal/学橙儿童隐私保护政策.md">儿童隐私</a>
      </div>
      <div className="footer-bottom">
        <span>联系与反馈：support@studyjourney.cn</span>
        <span>
          <a href="https://beian.miit.gov.cn/" target="_blank" rel="noreferrer">
            蜀ICP备2026078845号-1
          </a>
          {' · '}成都青羊学橙科技工作室
        </span>
        <span>© 2026 学橙 · 让每一次学习都被看见</span>
      </div>
    </footer>
  );
}
