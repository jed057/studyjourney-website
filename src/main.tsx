import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Home from './pages/Home';
import Xuecheng from './pages/Xuecheng';
import ParentCheck from './pages/ParentCheck';
import Skills from './pages/Skills';
import './index.css';

// 多个静态入口共用同一个 bundle，按 pathname 选择页面（无需 router 依赖）
const path = window.location.pathname.replace(/\/+$/, '');
const Page = path.startsWith('/xuecheng')
  ? Xuecheng
  : path.startsWith('/parent-check')
    ? ParentCheck
    : path.startsWith('/skills')
      ? Skills
      : Home;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Page />
  </StrictMode>
);
