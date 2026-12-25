// Example stories. Nobody can post here, because nobody would be there to read it.
import { useState } from 'react';
import { Phone } from 'lucide-react';
import { EXAMPLES, CATEGORIES } from '../data/examples';
import { useLanguage } from '../contexts/LanguageContext';

export default function Community() {
  const { t } = useLanguage();
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? EXAMPLES : EXAMPLES.filter((e) => e.category === active);
  const chip = (on: boolean) => `px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${on ? 'bg-earth-sage text-white' : 'bg-white text-earth-sage border border-earth-sand/20 hover:border-earth-sage'}`;

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <header className="space-y-3">
        <h1 className="text-4xl font-serif font-bold text-earth-charcoal">{t.community.title}</h1>
        <p className="text-lg text-earth-charcoal/80 leading-relaxed">{t.community.subtitle}</p>
      </header>

      <a href="tel:988" className="flex items-center gap-4 p-6 bg-earth-terracotta/5 rounded-3xl border border-earth-terracotta/30 hover:border-earth-terracotta transition-colors">
        <Phone className="w-6 h-6 text-earth-terracotta flex-shrink-0" aria-hidden="true" />
        <span className="text-earth-charcoal leading-relaxed">{t.community.realPerson}</span>
      </a>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {['All', ...CATEGORIES].map((c) => (
          <button key={c} type="button" onClick={() => setActive(c)} aria-pressed={active === c} className={chip(active === c)}>
            {c === 'All' ? t.community.allStories : c}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {shown.map((e) => (
          <article key={e.content} className="bg-white p-8 rounded-[2rem] shadow-sm border border-earth-sand/10 space-y-4">
            <p className="text-sm font-bold text-earth-sage">{t.community.example} {e.category}</p>
            <p className="text-earth-charcoal/90 text-lg leading-relaxed font-sans">{e.content}</p>
            {e.reply && <p className="pl-6 border-l-2 border-earth-sage/30 text-earth-charcoal/80 leading-relaxed">{e.reply}</p>}
          </article>
        ))}
      </div>
    </div>
  );
}
