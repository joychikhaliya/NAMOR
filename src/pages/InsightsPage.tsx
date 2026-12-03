import {ArrowLeft, ArrowRight} from 'lucide-react';
import {motion} from 'motion/react';
import {useRef, useState} from 'react';
import GlassCard from '../components/GlassCard';
import {useRouter} from '../context/RouterContext';
import {
  INSIGHT_CATEGORIES,
  INSIGHT_TOPICS,
  type InsightCategory,
  type InsightTopic,
} from '../data/namorData';

interface InsightsPageProps {
  slug?: string;
}

function ArticleDetailView({topic}: {topic: InsightTopic}) {
  const {navigate} = useRouter();
  const currentIdx = INSIGHT_TOPICS.findIndex((t) => t.slug === topic.slug);
  const nextTopic = INSIGHT_TOPICS[(currentIdx + 1) % INSIGHT_TOPICS.length];

  return (
    <div className="pt-24 sm:pt-32 lg:pt-40 pb-16 sm:pb-20 lg:pb-28 bg-[#1a1a1a]">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 lg:px-10">
        <button
          type="button"
          onClick={() => navigate('/insights')}
          className="inline-flex items-center gap-2 min-h-[44px] text-xs font-semibold uppercase tracking-wider text-[#f5f5f5]/70 hover:text-[#f5f5f5] transition-colors cursor-pointer mb-6 sm:mb-8"
        >
          <ArrowLeft className="w-4 h-4 text-[#b10100]" />
          <span>Back to Insights &amp; Updates</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 text-xs text-[#f5ebd0]/85 mb-4">
          <span>{topic.category}</span>
          <span aria-hidden="true">·</span>
          <span>{topic.statusLabel}</span>
          <span aria-hidden="true">·</span>
          <span>{topic.readTimeEstimate}</span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#f5f5f5] leading-[1.08]">
          {topic.title}
        </h1>

        <p className="mt-5 sm:mt-6 text-base sm:text-xl text-[#f5f5f5]/80 leading-relaxed">
          {topic.summary}
        </p>

        {/* Editorial Outline Sections */}
        <div className="mt-10 sm:mt-12 space-y-8 sm:space-y-10 border-t border-[#f5f5f5]/12 pt-8 sm:pt-10">
          {topic.editorialOutline.map((section, idx) => (
            <section key={section.heading} className="space-y-3">
              <div className="flex items-start gap-3">
                <span className="font-display text-sm font-bold text-[#b10100] tabular-nums mt-1">
                  0{idx + 1}
                </span>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#f5f5f5]">
                  {section.heading}
                </h2>
              </div>
              <p className="text-sm sm:text-base lg:text-lg text-[#f5f5f5]/78 leading-relaxed">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        {/* Key Discussion Questions */}
        <GlassCard variant="blue" className="mt-10 sm:mt-12 p-6 sm:p-9">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f5ebd0] mb-4">
            Key Ecosystem Questions Explored
          </p>
          <ul className="space-y-3 text-sm sm:text-base text-[#f5f5f5]/85">
            {topic.keyQuestions.map((q) => (
              <li key={q} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#b10100] shrink-0" />
                <span>{q}</span>
              </li>
            ))}
          </ul>
        </GlassCard>

        {/* Next Topic & CTA */}
        <div className="mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-[#f5f5f5]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => navigate(`/insights/${nextTopic.slug}`)}
            className="text-left group cursor-pointer"
          >
            <span className="block text-xs uppercase tracking-widest text-[#f5f5f5]/50">
              Next Proposed Topic
            </span>
            <span className="mt-1 inline-flex items-center gap-2 font-display text-base sm:text-lg font-bold text-[#f5f5f5] group-hover:text-[#b10100] transition-colors">
              <span>{nextTopic.title}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="w-full sm:w-auto min-h-[48px] px-6 py-3.5 bg-[#b10100] hover:bg-[#7f011f] text-[#f5f5f5] text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
          >
            Discuss This Topic
          </button>
        </div>
      </div>
    </div>
  );
}

export default function InsightsPage({slug}: InsightsPageProps) {
  const {navigate} = useRouter();
  const [selectedCategory, setSelectedCategory] = useState<InsightCategory>('All Topics');
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const carouselRef = useRef<HTMLDivElement | null>(null);

  if (slug) {
    const matched = INSIGHT_TOPICS.find((t) => t.slug === slug);
    if (matched) {
      return <ArticleDetailView topic={matched} />;
    }
  }

  const filteredTopics =
    selectedCategory === 'All Topics'
      ? INSIGHT_TOPICS
      : INSIGHT_TOPICS.filter((t) => t.category === selectedCategory);

  const scrollFeatured = (nextIdx: number) => {
    const clamped = (nextIdx + INSIGHT_TOPICS.length) % INSIGHT_TOPICS.length;
    setFeaturedIndex(clamped);
    const track = carouselRef.current;
    if (!track) return;
    const card = track.children[clamped] as HTMLElement | undefined;
    if (card) {
      track.scrollTo({left: card.offsetLeft, behavior: 'smooth'});
    }
  };

  return (
    <div className="pt-24 sm:pt-32 lg:pt-40 pb-16 sm:pb-20 lg:pb-28 bg-[#1a1a1a]">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.6, ease: [0.16, 1, 0.3, 1]}}
          className="max-w-3xl mb-10 sm:mb-14"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#b10100] mb-3 sm:mb-4">
            Insights &amp; Updates
          </p>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#f5f5f5] leading-[1.03]">
            PERSPECTIVES FROM
            <br />
            <span className="text-[#f5ebd0]">THE GAMING ECOSYSTEM.</span>
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-[#f5f5f5]/78 leading-relaxed">
            Proposed editorial topics exploring playtesting, community longevity, gaming visibility,
            and competitive ecosystems.
          </p>
        </motion.div>

        {/* Featured Topic Carousel */}
        <div className="mb-12 sm:mb-16">
          <div className="flex items-center justify-between gap-4 mb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f5ebd0]">
              Featured Editorial Briefs
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => scrollFeatured(featuredIndex - 1)}
                aria-label="Previous featured topic"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#f5f5f5]/15 hover:border-[#b10100] text-[#f5f5f5] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollFeatured(featuredIndex + 1)}
                aria-label="Next featured topic"
                className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#f5f5f5]/15 hover:border-[#b10100] text-[#f5f5f5] cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-5 sm:gap-6 overflow-x-auto snap-x snap-mandatory pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {INSIGHT_TOPICS.map((topic) => (
              <button
                key={topic.slug}
                type="button"
                onClick={() => navigate(`/insights/${topic.slug}`)}
                className="group shrink-0 snap-start w-[85vw] sm:w-[520px] lg:w-[620px] text-left rounded-2xl glass-panel-red border border-[#b10100]/30 hover:border-[#b10100] p-6 sm:p-9 transition-colors cursor-pointer flex flex-col justify-between min-h-[240px] sm:min-h-[260px]"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#f5ebd0]/80 mb-3">
                    <span>{topic.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{topic.statusLabel}</span>
                  </div>
                  <h2 className="font-display text-xl sm:text-3xl font-bold text-[#f5f5f5] group-hover:text-[#f5ebd0] transition-colors">
                    {topic.title}
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-[#f5f5f5]/78 leading-relaxed">
                    {topic.summary}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#b10100] group-hover:text-[#f5ebd0]">
                  <span>Read Editorial Brief</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8 sm:mb-10 flex flex-wrap items-center gap-2">
          {INSIGHT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`min-h-[40px] px-4 py-2 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#b10100] border-[#b10100] text-[#f5f5f5]'
                    : 'bg-[#1a1a1a]/80 border-[#f5f5f5]/15 text-[#f5f5f5]/70 hover:text-[#f5f5f5]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Editorial Cards Grid */}
        {filteredTopics.length === 0 ? (
          <GlassCard className="p-8 sm:p-10 text-center">
            <p className="font-display text-xl font-bold text-[#f5f5f5]">
              Editorial briefs for {selectedCategory} are in preparation.
            </p>
            <p className="mt-2 text-sm text-[#f5f5f5]/70">
              Select another category or view all proposed topics to explore our gaming ecosystem
              perspectives.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCategory('All Topics')}
              className="mt-6 min-h-[44px] px-5 py-2.5 bg-[#b10100] text-[#f5f5f5] text-xs font-semibold uppercase tracking-wider rounded-lg cursor-pointer"
            >
              Show All Topics
            </button>
          </GlassCard>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredTopics.map((topic) => (
              <button
                key={topic.slug}
                type="button"
                onClick={() => navigate(`/insights/${topic.slug}`)}
                className="group text-left rounded-2xl glass-panel border border-[#f5f5f5]/10 hover:border-[#b10100] p-6 sm:p-7 transition-colors cursor-pointer flex flex-col justify-between min-h-[240px] sm:min-h-[260px]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="font-display text-xl font-bold text-[#b10100] tabular-nums">
                      {topic.index}
                    </span>
                    <span className="text-xs text-[#f5ebd0]/75">{topic.statusLabel}</span>
                  </div>
                  <p className="text-xs text-[#f5f5f5]/55 mb-2">{topic.category}</p>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#f5f5f5] group-hover:text-[#f5ebd0] transition-colors">
                    {topic.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#f5f5f5]/75 leading-relaxed">
                    {topic.summary}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#f5f5f5]/80 group-hover:text-[#b10100] transition-colors">
                  <span>Open Brief</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
