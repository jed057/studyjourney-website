import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import Home from './pages/Home';
import Xuecheng from './pages/Xuecheng';
import './index.css';

// 三个静态入口共用同一个 bundle，按 pathname 选择页面（无需 router 依赖）
const path = window.location.pathname.replace(/\/+$/, '');
// 目前只有两个可用页面：工作室首页与学橙产品页。
// 「学橙家长查」（原成都升学）内容待重做，页面暂不注册。
const Page = path.startsWith('/xuecheng') ? Xuecheng : Home;

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Page />
  </StrictMode>
);
