import Link from 'next/link';
import config from '../config';

export default function Home() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial' }}>
      <h1>欢迎来到 PCB 资源分享网站</h1>
      <p>这里你可以浏览文章、观看视频，并跳转到我的社交平台。</p>
      <div style={{ marginTop: '1rem' }}>
        <a href={config.xiaohongshu} target="_blank" rel="noopener noreferrer">📎 小红书</a><br />
        <a href={config.douyin} target="_blank" rel="noopener noreferrer">📎 抖音</a>
      </div>
    </div>
  );
}
