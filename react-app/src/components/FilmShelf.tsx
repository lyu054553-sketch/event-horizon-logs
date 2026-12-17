import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useI18n } from '../i18n';
import '../styles/films.css';

const films = [
  {
    id: 'well', time: '01:04',
    zh: ['守住这口井', '像素叙事游戏', '今天要不要接下这笔大单？我把山泉品牌的故事做成了一款经营游戏。玩家坐在厂长的位置上，得在水源、口碑和现金流之间做取舍。'],
    en: ['Guard the Well', 'Narrative game', 'Should you accept that big order? I turned a spring water brand’s story into a pixel art game about balancing water supply, reputation and cash flow.'],
  },
  {
    id: 'stock', time: '01:06',
    zh: ['货不压钱', '零售与库存', '一边滞销，一边缺货。用虚构的零食门店数据，演示如何找到积压的商品，比较调拨和减采方案，再交给负责人审批。'],
    en: ['Cash in Stock', 'Retail operations', 'One store has too much stock, another too little. A simulated retail chain shows how to spot slow sellers, compare transfers with smaller orders and request approval.'],
  },
  {
    id: 'yinuo', time: '01:19',
    zh: ['衣诺 · 定制服装接单工作台', '服装设计助手', '客户说要梅花，方案里却写成暗花。衣诺用五步工作台把客户原话逐句拆成需求，确认后升版，再匹配资源、生成视觉提示词并归档成交接单。演示使用示例数据。'],
    en: ['Yinuo · Custom apparel workbench', 'Fashion design', 'A client asks for plum blossoms, but the proposal says floral print. Yinuo turns the conversation into a traceable plan across five steps, then hands it off to the designer. Demo uses sample data.'],
  },
  {
    id: 'sprout', time: '01:20',
    zh: ['小芽亲子成长助手', '亲子教育', '把幼儿园发来的一条作业通知，变成孩子能自己动手做的小任务。从读完一本书到画下最喜欢的一幕，家长可以陪着做，把作品留给孩子。'],
    en: ['Little Sprout', 'Family learning', 'A kindergarten assignment becomes a hands-on activity. Children read with a parent, draw their favorite scene and keep a record of what they made.'],
  },
  {
    id: 'river', time: '03:19',
    zh: ['黄河拾忆', '文化与空间交互', '沿三维河图顺流而下，翻看沿岸城市的故事，再亲手转动一块陶泥。地图、档案和拉坯体验串起一次可以带走城市印章的旅行。'],
    en: ['River Memories', 'Cultural exploration', 'Follow a 3D map of the Yellow River, browse stories from its cities, shape clay on a virtual wheel and collect stamps along the way.'],
  },
];
export default function FilmShelf() {
  const { lang } = useI18n();
  const zh = lang === 'zh';
  const [params, setParams] = useSearchParams();
  const current = films.find(f => f.id === params.get('film')) ?? films[0];
  const [title, category, story] = zh ? current.zh : current.en;
  const player = useRef<HTMLVideoElement>(null);
  const startOnSelect = useRef(false);
  const [error, setError] = useState(false);
  const play = () => { player.current?.play().catch(() => { /* Native controls remain available. */ }); };
  useEffect(() => {
    setError(false);
    if (startOnSelect.current) {
      startOnSelect.current = false;
      player.current?.scrollIntoView({block:'nearest'});
      play();
    }
  }, [current, params]);
  return <section className="films">
    <div className="films-head">
      <div>
        <span className="films-meta">LIU YANG &nbsp; / &nbsp; SELECTED WORKS</span>
        <h1>{zh ? '刘洋的作品集' : 'Liu Yang’s Portfolio'}</h1>
        <p>{zh ? '郑州唯润智能科技 CTO · 中源黑客松联合创始人' : 'CTO at Zhengzhou Weirun Intelligent Technology · Co-founder of Zhongyuan Hackathon'}</p>
      </div>
      <a className="film-pdf" href="/works/liu-yang.pdf" target="_blank" rel="noopener noreferrer">{zh ? '查看一页作品集' : 'View portfolio'} <small>PDF</small> ↗</a>
    </div>
    <div className="film-grid">
      <article>
        <div className="film-screen">
          <video key={current.id} ref={player} controls playsInline preload="none" aria-label={title}
            poster={`/works/${current.id}.jpg`} src={`/works/${current.id}.mp4`}
            onError={() => setError(true)} />
        </div>
        {error && <a href={`/works/${current.id}.mp4`}>{zh ? '播放失败，点此直接打开视频' : 'Playback failed. Open video directly.'}</a>}
        <div aria-live="polite" className="film-copy">
          <h2>{title}</h2><span>{category}</span>
          <p>{story}</p>
        </div>
      </article>
      <aside>
        <div className="films-meta">{zh ? '作品放映' : 'PLAYLIST'} <span>{String(films.length).padStart(2, '0')}</span></div>
        {films.map(f => {
          const active = current.id === f.id;
          const [name, type] = zh ? f.zh : f.en;
          return <button key={f.id} type="button" className="film-item" aria-current={active ? 'true' : undefined}
            onClick={() => {
              if (!active) { startOnSelect.current = true; setParams({film: f.id}, {replace:true}); }
              else { player.current?.scrollIntoView({block:'nearest'}); play(); }
            }}>
            <img src={`/works/${f.id}.jpg`} alt="" />
            <span><strong>{name}</strong><small>{type}</small></span><time>{f.time}</time>
          </button>;
        })}
      </aside>
    </div>
  </section>;
}
