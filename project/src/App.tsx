import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  CirclePlay,
  Clock3,
  Disc3,
  Gift,
  Heart,
  Instagram,
  Menu,
  MessageCircleHeart,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';

const couplePhoto = '/photo_5866373831520359478_x.jpg';
const surpriseMessage = 'بصي يا عجله عمري احنا عدينا ب أوقات ومواقف وحاجات ممكن محدش عدي بيها قبل كده و يمكن حصلت بس معتقدش ان بعدها كملوا احنا مكتوبين ل بعض يمكن م زي بعض في حاجات بس حلاوتها ان احنا مكملين وبنعدي م هعرف أصلا أشوفك بعدين مع حد تاني حتي لو أنا اللي بعدت (ودي م هتحصل ) وم هعرف ابقي عادي مع اللي هتبقي معايا بعدين انتي بالنسبه ل صلاح ادمان جرعه لو مخدتهاش كل دقيقه ببقي زي الجربان كده م عارف اقعد من غيرك ربنا يخليكي ليا يا ست الكل وست البنات وميحرمنيش منك أبدا وكل سنه وانتي طيبه يا احلي قمر في الدنيا وان شاء الله كل سنه تفضلي تشوفي مني الكلام ده وميتقطعش دايما شايفه صلاح غلط وصلاح م بيحبني وصلاح خاين وصلاح وصلاح بس وحياتك يا بت يا زيزي م حبيت ولا بحب غيرك
بعشقك يا اغلي حاجه في حياتي ربنا رزقني ب شخص م بيتعوض انتي اه شرموطه بس شخص ميتعوضش كفايه وجودك بس في حياتي بيغني عن اي حد كان في حياتي ان شاء الله سنه جميله بينا 🤍✨.';
const startDate = new Date(2025, 4, 24, 0, 0, 0);

const navItems = [
  { label: 'الرئيسية', href: '#home' },
  { label: 'حكايتنا', href: '#story' },
  { label: 'ذكرياتنا', href: '#memories' },
  { label: 'معرض الصور', href: '#gallery' },
  { label: 'الموسيقى', href: '#music' },
  { label: 'رسائل الحب', href: '#notes' },
];

const timeline = [
  { date: '٢٤ مايو ٢٠٢٥', title: 'أول صفحة في حكايتنا', copy: 'تاريخ واحد، وقلبان، وحكاية حسّينا من أول لحظة إنها شبه البيت.' },
  { date: '٠٨ يونيو ٢٠٢٥', title: 'ألف تفصيلة صغيرة', copy: 'كلام كتير بالليل، إفيهاتنا الخاصة، وإحساس إننا فاهمين بعض من غير كلام.' },
  { date: '٢٤ نوفمبر ٢٠٢٥', title: 'ست شهور مننا', copy: 'نص سنة من اختيار بعض في كل التفاصيل الهادية والجميلة.' },
  { date: '٢٤ مايو ٢٠٢٦', title: 'أول سنة لينا', copy: 'سنة كاملة من الذكريات، ولسه أجمل الفصول مستنيانا.' },
];

const galleryItems = [
  { caption: '', position: '50% 50%' },
  { caption: '', position: '42% 50%' },
  { caption: '', position: '64% 50%' },
  { caption: '', position: '50% 42%' },
];

const tracks = [
  { title: 'حكاية صغيرة للأبد', artist: 'نغمات حب · ٠١', src: '/songs/song1.mp3', duration: 180 },
  { title: 'الليلة لينا إحنا', artist: 'نغمات حب · ٠٢', src: '/songs/song2.mp3', duration: 210 },
  { title: 'خليك قريب', artist: 'نغمات حب · ٠٣', src: '/songs/song3.mp3', duration: 195 },
];

const durationLabels: Record<string, string> = {
  years: 'سنين',
  months: 'شهور',
  days: 'أيام',
  hours: 'ساعات',
  minutes: 'دقايق',
  seconds: 'ثواني',
};

const hearts = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  left: `${(index * 23 + 4) % 100}%`,
  size: `${10 + (index % 4) * 5}px`,
  delay: `${(index % 7) * -2.2}s`,
  duration: `${11 + (index % 5) * 2}s`,
  drift: `${index % 2 === 0 ? 42 : -42}px`,
}));

function formatTime(seconds: number) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
  const remainder = Math.floor(seconds % 60).toString().padStart(2, '0');
  return `${minutes}:${remainder}`;
}

function relationshipDuration(now: Date) {
  let cursor = new Date(startDate);
  let years = now.getFullYear() - cursor.getFullYear();
  cursor.setFullYear(cursor.getFullYear() + years);
  if (cursor > now) {
    years -= 1;
    cursor = new Date(startDate);
    cursor.setFullYear(cursor.getFullYear() + years);
  }

  let months = now.getMonth() - cursor.getMonth();
  if (months < 0) months += 12;
  cursor.setMonth(cursor.getMonth() + months);
  if (cursor > now) {
    months -= 1;
    cursor = new Date(startDate);
    cursor.setFullYear(cursor.getFullYear() + years);
    cursor.setMonth(cursor.getMonth() + months);
  }

  const remainder = now.getTime() - cursor.getTime();
  const days = Math.floor(remainder / 86400000);
  const hours = Math.floor((remainder % 86400000) / 3600000);
  const minutes = Math.floor((remainder % 3600000) / 60000);
  const seconds = Math.floor((remainder % 60000) / 1000);

  return { years, months, days, hours, minutes, seconds };
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="social-svg">
      <path fill="currentColor" d="M15.7 4.3c.4 1.8 1.4 2.9 3.3 3.1v2.6a8.4 8.4 0 0 1-3.3-1v5.4a5.6 5.6 0 1 1-4.8-5.5v2.7a2.8 2.8 0 1 0 2.1 2.7V4.3h2.7Z" />
    </svg>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [now, setNow] = useState(new Date());
  const [activePhoto, setActivePhoto] = useState<number | null>(null);
  const [activeTrack, setActiveTrack] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [trackDuration, setTrackDuration] = useState(tracks[0].duration);
  const [volume, setVolume] = useState(0.55);
  const [audioError, setAudioError] = useState(false);
  const [clickedHearts, setClickedHearts] = useState<boolean[]>(() => Array(7).fill(false));
  const [fireworks, setFireworks] = useState(false);
  const [answer, setAnswer] = useState(false);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const duration = useMemo(() => relationshipDuration(now), [now]);
  const totalDays = Math.floor((now.getTime() - startDate.getTime()) / 86400000);
  const currentTrack = tracks[activeTrack];
  const allHeartsClicked = clickedHearts.every(Boolean);

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible')),
      { threshold: 0.14 },
    );
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActiveSection(entry.target.id)),
      { rootMargin: '-28% 0px -62% 0px' },
    );
    navItems.forEach((item) => {
      const section = document.querySelector(item.href);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivePhoto(null);
      }
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    audio.src = tracks[activeTrack].src;
    audio.load();
    setCurrentTime(0);
    setTrackDuration(tracks[activeTrack].duration);
    setAudioError(false);
  }, [activeTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      void audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying, activeTrack]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) void audio.play().catch(() => setIsPlaying(false));
    else audio.pause();
  }, [isPlaying]);

  useEffect(() => {
    document.body.style.overflow = activePhoto !== null ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [activePhoto]);


  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const changeTrack = (direction: number) => {
    setActiveTrack((track) => (track + direction + tracks.length) % tracks.length);
    setCurrentTime(0);
  };

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio || audioError) return;
    if (audio.paused) {
      void audio.play().then(() => setIsPlaying(true)).catch(() => setAudioError(true));
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const handleAudioLoaded = () => {
    const audio = audioRef.current;
    if (audio && Number.isFinite(audio.duration)) setTrackDuration(audio.duration);
  };

  const handleAudioTimeUpdate = () => {
    const audio = audioRef.current;
    if (audio) setCurrentTime(audio.currentTime);
  };

  const handleAudioEnded = () => {
    setActiveTrack((track) => (track + 1) % tracks.length);
  };

  const handleAudioError = () => {
    setAudioError(true);
    setIsPlaying(false);
  };

  const handleHeartClick = (index: number) => {
    if (clickedHearts[index]) return;
    const nextHearts = clickedHearts.map((clicked, heartIndex) => clicked || heartIndex === index);
    setClickedHearts(nextHearts);
    if (nextHearts.every(Boolean)) {
      setFireworks(true);
      window.setTimeout(() => setFireworks(false), 2200);
    }
  };

  const moveNoButton = () => {
    setNoOffset({ x: Math.round(Math.random() * 150 - 75), y: Math.round(Math.random() * 70 - 35) });
  };

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />
      <div className="floating-hearts" aria-hidden="true">
        {hearts.map((heart) => (
          <Heart
            key={heart.id}
            className="floating-heart"
            fill="currentColor"
            style={{
              left: heart.left,
              width: heart.size,
              height: heart.size,
              animationDelay: heart.delay,
              animationDuration: heart.duration,
              ['--drift' as string]: heart.drift,
            } as CSSProperties}
          />
        ))}
      </div>

      <header className={`site-header ${scrolled ? 'site-header-scrolled' : ''}`}>
        <button className="brand" type="button" onClick={() => scrollTo('#home')} aria-label="العودة للرئيسية">
          <span className="brand-mark"><Heart size={15} fill="currentColor" /></span>
          <span><strong>SALAH GOMAA</strong><em> ♥ </em><strong>ZEZE A7MED</strong></span>
        </button>
        <nav className={`desktop-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="التنقل الرئيسي">
          {navItems.map((item) => <a className={activeSection === item.href.slice(1) ? 'nav-active' : ''} key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>)}
        </nav>
        <button className="menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-label="فتح القائمة" aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main>
        <section id="home" className="hero section-shell">
          <div className="hero-copy reveal">
            <p className="eyebrow"><span /> حكايتنا مكتوبة بالحب</p>
            <h1 aria-label="SALAH GOMAA ❤️ ZEZE A7MED">SALAH GOMAA <span className="hero-heart"><Heart fill="currentColor" size={42} /></span><br /><i>ZEZE A7MED</i></h1>
            <p className="hero-lede">اسمين، وعالم صغير كله حب، وكل الأسباب اللي تخلينا نصدق إن أجمل فصول حكايتنا لسه جاية.</p>
            <div className="hero-actions">
              <button className="button button-primary" type="button" onClick={() => scrollTo('#story')}>اكتشفي حكايتنا <ArrowDown size={16} /></button>
              <button className="text-button" type="button" onClick={() => scrollTo('#playground')}>روحي لمفاجأتنا <Gift size={16} /></button>
            </div>
            <div className="hero-signature"><span>مع بعض من</span><strong>٢٤.٠٥.٢٠٢٥</strong></div>
          </div>

          <div className="hero-visual reveal reveal-delay-1">
            <div className="photo-halo" />
            <div className="hero-photo-frame">
              <img src={couplePhoto} alt="صورة صلاح وزيزي معًا" />
              <div className="photo-overlay" />
              <span className="photo-stamp"><Sparkles size={14} /> مكاننا المفضل</span>
            </div>
            <div className="hero-photo-card"><Heart size={15} fill="currentColor" /><span>من تفاصيلنا الصغيرة</span></div>
            <span className="hero-orbit orbit-one" /><span className="hero-orbit orbit-two" />
          </div>
        </section>

        <section id="story" className="story section-shell section-space">
          <div className="section-heading reveal">
            <p className="eyebrow"><span /> بداية كل حاجة</p>
            <h2>حكايتنا شبه <em>البيت.</em></h2>
            <p>في حكايات صوتها عالي، وحكايتنا معمولة من التفاصيل اللي بتفضل: ضحكة محفوظة، كلام طويل بالليل، وإيد بتمد لإيدك من غير تفكير.</p>
          </div>
          <div className="story-grid">
            <article className="quote-card reveal">
              <div className="quote-mark">“</div>
              <p>في سحر خاص لما تلاقي حد يخلي أبسط الأيام تستاهل تتحفظ في القلب.</p>
              <div className="card-rule" /><span>لينا إحنا الاتنين</span>
            </article>
            <div className="story-copy reveal reveal-delay-1">
              <p>من أول يوم وكل يوم بعده، وإنتي دخلتي نور أهدى وأجمل لعالمي. الركن الصغير ده عشان يفضل فاكرنا بضحكنا، وأمنياتنا، ووعودنا الهادية اللي تخصنا إحنا بس.</p>
              <div className="story-details">
                <div><CalendarDays size={18} /><span><b>تاريخنا</b>٢٤ مايو ٢٠٢٥</span></div>
                <div><MessageCircleHeart size={18} /><span><b>لغتنا</b>التفاصيل الصغيرة</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="counter-section section-shell reveal">
          <div className="counter-intro"><p className="eyebrow"><span /> ولسه بنعد</p><h2>الوقت أحلى <em>معاكي.</em></h2><p>كل ثانية من يوم ما بدأنا، كانت سبب جديد يخلينا نبتسم.</p></div>
          <div className="counter-card">
            <div className="counter-topline"><span>إحنا بقالنا سوا</span><Clock3 size={16} /></div>
            <div className="counter-grid">
              {Object.entries(duration).map(([label, value]) => <div className="counter-unit" key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{durationLabels[label]}</span></div>)}
            </div>
            <div className="counter-bottomline"><span>{totalDays.toLocaleString('ar-EG')} يوم من اختيارك</span><Heart size={15} fill="currentColor" /></div>
          </div>
        </section>

        <section id="memories" className="memories section-shell section-space">
          <div className="section-heading centered reveal"><p className="eyebrow"><span /> فصول بنحتفظ بيها</p><h2>تفاصيل صغيرة، <em>معناها كبير.</em></h2><p>كل لحظة بتبقى أحلى لما يكون اسمك مكتوب جواها.</p></div>
          <div className="timeline">
            {timeline.map((item, index) => <article className={`timeline-item reveal ${index % 2 ? 'reveal-delay-1' : ''}`} key={item.date}>
              <div className="timeline-dot"><Heart size={13} fill="currentColor" /></div>
              <div className="timeline-card"><span className="timeline-date">{item.date}</span><h3>{item.title}</h3><p>{item.copy}</p><ArrowUpRight size={18} className="timeline-arrow" /></div>
            </article>)}
          </div>
        </section>

        <section id="gallery" className="gallery section-shell section-space">
          <div className="section-heading reveal"><p className="eyebrow"><span /> بعيني أنا</p><h2>صورتنا المفضلة <em>للأبد.</em></h2><p>صورة واحدة، وتفاصيل كتير أقدر أفضل أبص لها طول العمر.</p></div>
          <div className="gallery-grid">
            {galleryItems.map((item, index) => <button className={`gallery-card gallery-card-${index + 1} reveal`} key={item.caption} type="button" onClick={() => setActivePhoto(index)}>
              <img src={couplePhoto} alt={item.caption} style={{ objectPosition: item.position }} />
              <span className="gallery-overlay"><span>{item.caption}</span><ArrowUpRight size={17} /></span>
            </button>)}
          </div>
        </section>

        <section id="music" className="music-section section-shell section-space">
          <audio ref={audioRef} className="music-audio" preload="metadata" onLoadedMetadata={handleAudioLoaded} onTimeUpdate={handleAudioTimeUpdate} onEnded={handleAudioEnded} onError={handleAudioError} />
          <div className="section-heading centered reveal"><p className="eyebrow"><span /> دوسي تشغيل</p><h2>موسيقى <em>حكايتنا.</em></h2><p>تلات ألحان صغيرة للحظات اللي بتحبي تفضليها قريبة.</p></div>
          <div className="music-player reveal">
            <div className="player-art"><Disc3 size={44} /><span>نغمات<br />حب</span></div>
            <div className="player-main">
              <div className="now-playing"><span className="eyebrow">يعمل الآن</span><span className="track-number">٠{activeTrack + 1} / ٠٣</span></div>
              <h3>{currentTrack.title}</h3><p>{currentTrack.artist}</p>
              <div className="progress-row"><span>{formatTime(currentTime)}</span><input aria-label="تقدم الموسيقى" type="range" min="0" max={trackDuration} step="0.1" value={Math.min(currentTime, trackDuration)} onChange={(event) => { const nextTime = Number(event.target.value); setCurrentTime(nextTime); if (audioRef.current) audioRef.current.currentTime = nextTime; }} /><span>{formatTime(trackDuration)}</span></div>
              <div className="player-controls"><button type="button" className="control-button" onClick={() => changeTrack(-1)} aria-label="الأغنية السابقة"><ChevronLeft size={19} /></button><button type="button" className="play-button" onClick={togglePlayback} aria-label={isPlaying ? 'إيقاف مؤقت' : 'تشغيل'}>{isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}</button><button type="button" className="control-button" onClick={() => changeTrack(1)} aria-label="الأغنية التالية"><ChevronRight size={19} /></button><div className="volume-control">{volume === 0 ? <VolumeX size={17} /> : <Volume2 size={17} />}<input aria-label="مستوى الصوت" type="range" min="0" max="1" step="0.05" value={volume} onChange={(event) => setVolume(Number(event.target.value))} /></div></div>{audioError ? <p className="audio-status">أضيفي ملف الأغنية في مجلد songs عشان تشتغل</p> : null}
            </div>
            <div className="visualizer" aria-hidden="true">{Array.from({ length: 10 }, (_, index) => <i key={index} className={isPlaying ? 'bar-playing' : ''} style={{ height: `${18 + (index % 5) * 9}px`, animationDelay: `${index * 0.08}s` }} />)}</div>
          </div>
          <div className="track-list reveal">{tracks.map((track, index) => <button type="button" className={`track-row ${index === activeTrack ? 'track-row-active' : ''}`} key={track.title} onClick={() => { setActiveTrack(index); setCurrentTime(0); setIsPlaying(false); }}><span className="track-index">0{index + 1}</span><span className="track-info"><b>{track.title}</b><small>{track.artist}</small></span>{index === activeTrack && isPlaying ? <CirclePlay size={20} /> : <Play size={16} />}</button>)}</div>
        </section>

        <section id="notes" className="notes-section section-shell section-space" aria-label="الرسالة الخاصة">
          <div className="section-heading centered reveal"><p className="eyebrow"><span /> رسالة خاصة</p><h2>كلام من قلبي، <em>جوا حكايتنا.</em></h2><p>بعد ما تفتحي القلوب السبعة، رسالتي الخاصة هتظهر ليكي فوق صورتنا وتفضل جزء من حكايتنا.</p></div>
        </section>

        <section id="playground" className="playground section-shell section-space">
          <div className="section-heading centered reveal"><p className="eyebrow"><span /> وقت اللعب</p><h2>الحب في <em>التفاصيل.</em></h2><p>مفاجأتين صغيرين، عشان كل حكاية حب حلوة لازم يبقى فيها شوية لعب.</p></div>
          <div className="playground-grid">
            <article className="game-card reveal"><div className="game-card-heading"><span className="mini-icon"><Heart size={17} fill="currentColor" /></span><div><span className="eyebrow">صيد القلوب</span><h3>افتحي المفاجأة</h3></div></div><p>{allHeartsClicked ? 'كل القلوب اتجمعت، والمفاجأة ظهرت ليكي.' : `دوسي على القلوب السبعة كلها، فاضل ${clickedHearts.filter(Boolean).length} من ٧.`}</p><div className="heart-game seven-heart-game">{clickedHearts.map((clicked, index) => <button key={index} type="button" className={`game-heart ${clicked ? 'heart-collected' : ''}`} onClick={() => handleHeartClick(index)} aria-label={`القلب رقم ${index + 1} ${clicked ? 'اتفتح' : 'لسه مفتوح'}`}><Heart size={29} fill={clicked ? 'currentColor' : 'none'} /><span>{clicked ? <Check size={14} /> : index + 1}</span></button>)}<span className="game-score">{clickedHearts.filter(Boolean).length} / ٧</span></div></article>
            <article className="question-card reveal reveal-delay-1"><div className="question-glow" /><span className="mini-icon"><Zap size={17} fill="currentColor" /></span><span className="eyebrow">سؤال مهم جدًا</span><h3>هتختاريني<br /> كل مرة؟</h3><div className="question-actions"><button className="button button-primary" type="button" onClick={() => { setAnswer(true); setFireworks(true); window.setTimeout(() => setFireworks(false), 2200); }}>كل مرة طبعًا</button><button className="button button-ghost" type="button" onMouseEnter={moveNoButton} onClick={moveNoButton} style={{ transform: `translate(${noOffset.x}px, ${noOffset.y}px)` }}>هفكر شوية</button></div>{answer ? <p className="answer-line"><Heart size={14} fill="currentColor" /> كنت عارف، وأنا كمان.</p> : null}</article>
          </div>
          {allHeartsClicked ? <div className="surprise-reveal reveal is-visible">
            <div className="surprise-heading"><span className="surprise-heading-icon"><Heart size={21} fill="currentColor" /></span><p className="eyebrow">كل القلوب اتفتحت</p><h2>مفاجأة ليكي <span>❤️</span></h2><p>المفاجأة دي اتفتحت عشان إنتي خدتِ كل قلبي.</p></div>
            <div className="message-card">
              <div className="message-card-photo" style={{ backgroundImage: `url(${couplePhoto})` }} />
              <div className="message-card-overlay" />
              <div className="message-card-content">
                <div className="message-card-title"><Sparkles size={17} /><span>رسالة خاصة ليكي ❤️</span><Sparkles size={17} /></div>
                <p className="saved-message">{surpriseMessage}</p>
              </div>
            </div>
          </div> : null}
        </section>

        <section className="closing-section section-shell reveal">
          <div className="closing-card"><span className="closing-spark"><Sparkles size={18} /></span><p className="eyebrow">لأغلى حد عندي</p><h2>لِكل فصل جاي<br /><em>في حكايتنا.</em></h2><p>مهما الدنيا خدتنا، أتمنى نفضل دايمًا نعرف نرجع لنفس الإحساس الحلو ده.</p><button className="button button-light" type="button" onClick={() => scrollTo('#home')}>نرجع للبداية <ArrowUpRight size={16} /></button></div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <div className="footer-main"><div className="footer-brand"><span className="brand-mark"><Heart size={15} fill="currentColor" /></span><div><strong>SALAH GOMAA <span>♥</span> ZEZE A7MED</strong><p>مع كل حبي</p></div></div><div className="social-links"><span>عالمنا الصغير على السوشيال</span><div className="social-icons"><a href="https://www.tiktok.com/@salahgomaa123" target="_blank" rel="noreferrer" aria-label="تيك توك صلاح"><TikTokIcon /></a><a href="https://www.tiktok.com/@zezesalama88" target="_blank" rel="noreferrer" aria-label="تيك توك زيزي"><TikTokIcon /></a><a href="https://www.instagram.com/zeze_a7med_/" target="_blank" rel="noreferrer" aria-label="إنستجرام زيزي"><Instagram size={17} /></a><a href="https://www.instagram.com/salahgomaa_1192009/" target="_blank" rel="noreferrer" aria-label="إنستجرام صلاح"><Instagram size={17} /></a></div></div></div><div className="footer-bottom"><span>© ٢٠٢٥ — حكايتنا لسه بتتكتب</span><button type="button" onClick={() => scrollTo('#home')}>العودة للأعلى <ArrowUpRight size={14} /></button></div>
      </footer>

      <button className="scroll-top" type="button" onClick={() => scrollTo('#home')} aria-label="العودة للأعلى"><ArrowUpRight size={18} /></button>

      {activePhoto !== null ? <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="عارض الصور" onClick={() => setActivePhoto(null)}><div className="photo-modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" type="button" onClick={() => setActivePhoto(null)} aria-label="إغلاق عارض الصور"><X size={20} /></button><img src={couplePhoto} alt={galleryItems[activePhoto].caption} style={{ objectPosition: galleryItems[activePhoto].position }} /><div className="modal-caption"><span>{galleryItems[activePhoto].caption}</span><div><button type="button" onClick={() => setActivePhoto((activePhoto - 1 + galleryItems.length) % galleryItems.length)} aria-label="الصورة السابقة"><ArrowLeft size={18} /></button><button type="button" onClick={() => setActivePhoto((activePhoto + 1) % galleryItems.length)} aria-label="الصورة التالية"><ArrowRight size={18} /></button></div></div></div></div> : null}


      {fireworks ? <div className="fireworks" aria-hidden="true">{Array.from({ length: 18 }, (_, index) => <i key={index} style={{ '--x': `${(index % 6) * 18 - 45}px`, '--y': `${Math.floor(index / 6) * 20 - 32}px`, '--delay': `${(index % 6) * 0.08}s` } as CSSProperties}><Heart size={16} fill="currentColor" /></i>)}</div> : null}
    </div>
  );
}

export default App;
