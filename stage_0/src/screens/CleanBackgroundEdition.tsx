import React from 'react';

interface Props {
  onNavigate: () => void;
}

export default function CleanBackgroundEdition({ onNavigate }: Props) {
  return (
    <div className="selection:bg-s1-primary-container selection:text-s1-surface-container-lowest">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] md:h-screen w-full flex items-center justify-center overflow-hidden bg-black" id="hero">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 flex items-center justify-center">
            <video autoPlay className="w-full h-full object-contain md:object-cover" loop muted playsInline>
              <source src="https://stage0.oss-cn-beijing.aliyuncs.com/Video-1776133649705.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-10"></div>
        </div>
        <div className="relative z-20 text-center max-w-5xl px-6 py-20 md:pt-24">
          <h1 className="mb-4 tracking-tighter">
            <img alt="STAGE:0" className="h-auto w-[80%] max-w-[400px] md:max-w-[600px] mx-auto drop-shadow-[0_0_30px_rgba(0,0,0,0.8)]" src="https://lh3.googleusercontent.com/aida/ADBb0uhfJH0bOLf8yQhxNML2ikV_BH9KJpluMhoyhzW5xn_E_pPMc70UoFoCSMp67XMpeqDLvAVmbhsg0iTLyeQOBQEETBiXkSUpuyG5GuKzWMf_zGTbOhsr5AabL7FbaFOyPes-d4EgCDrnhizLeYS7QtTBknnypltQIhHMJBS5Z8QxuvXqBqWqYMlekWVZ8CqzCVPH8nQbC-RbaZI203oG8bBCUftDSe-HmjNXV3kVEurLejztaaU4kHlcwkwa3WYkVdyd_fHjw15BGw" />
          </h1>
          <p className="text-base md:text-2xl font-light tracking-[0.3em] uppercase mb-12 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">无限流生存战AI漫剧</p>
          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <button onClick={onNavigate} className="bg-s1-primary-container text-black px-10 py-3 md:px-12 md:py-4 rounded-full font-semibold flex items-center gap-3 transition-transform hover:scale-105 active:scale-95 shadow-lg shadow-s1-primary-container/20">
              <span className="material-symbols-outlined" data-icon="play_arrow">play_arrow</span>
              观看概念PV
            </button>
            <button className="liquid-glass px-10 py-3 md:px-12 md:py-4 rounded-full font-light border border-s1-primary-container/20 hover:bg-s1-primary-container/10 transition-all text-white">
              了解更多
            </button>
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 opacity-60 animate-bounce text-s1-primary-container z-20 text-center justify-center">
          <span className="text-[9px] tracking-widest uppercase text-white drop-shadow-md">Scroll</span>
          <span className="material-symbols-outlined text-sm" data-icon="expand_more">expand_more</span>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 md:py-32 px-6 md:px-24 bg-obsidian-gradient relative overflow-hidden" id="experience">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center relative z-10">
          <div className="relative group">
            <div className="absolute -inset-4 bg-s1-primary-fixed/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
            <img alt="Ethereal story origin" className="rounded-lg w-full aspect-[4/5] object-cover filter transition-all duration-700 border border-white/10" src="https://stage0.oss-cn-beijing.aliyuncs.com/%E6%B1%9F%E7%87%83.jpg" />
          </div>
          <div>
            <h2 className="text-4xl md:text-7xl font-serif italic mb-8 leading-tight">世界观背景</h2>
            <div className="liquid-glass p-8 md:p-12 rounded-lg relative">
              <div className="text-lg md:text-xl font-light leading-relaxed text-white/90 mb-6">
                <p className="mb-2 text-[18px] leading-[1.6] text-white"><span className="tracking-[0.6px]">一个名为</span><span className="tracking-[0.6px]">“主神空间”</span><span className="tracking-[0.6px]">的神秘领域，每隔七天强制拉入一批人类。</span></p>
                <p className="mb-2 text-[18px] leading-[1.6] text-white"><span className="tracking-[0.6px]">他们被投放到各种主题的副本世界，需要找到</span><span className="tracking-[0.6px]">“关键NPC”</span><span className="tracking-[0.6px]">触发剧情，才能开启舞台PK。</span></p>
                <p className="text-[18px] leading-[1.6] text-white"><span className="tracking-[0.6px]">胜者返回现实，败者被抹去记忆，成为空间里的NPC，下一次以全新人格出现。</span></p>
              </div>
              <p className="text-base md:text-xl font-light leading-relaxed text-white/90">
                在这里，每一段被遗忘的旋律，每一束熄灭的光影，都被重新解构并赋予了超越感官的生命。你作为“策展人”，将通过视觉与声效的交织，重塑这个数字荒原的秩序。
              </p>
              <div className="mt-12 flex items-center gap-4">
                <div className="h-[1px] w-12 bg-s1-primary-container/40"></div>
                <span className="text-xs tracking-[0.4em] uppercase text-s1-primary-container italic">Digital Curator Archive 001</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Character Bios */}
      <section className="py-32 bg-s1-surface-container-lowest" id="cast">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-serif italic mb-4 text-white">策展档案：角色</h2>
            <p className="text-s1-primary-container/60 tracking-widest uppercase text-sm">Personnel Archives</p>
          </div>
          <div className="space-y-32">
            {/* Character 1 */}
            <div className="flex flex-col md:flex-row items-center gap-16 md:gap-32">
              <div className="w-full md:w-1/2 order-2 md:order-1">
                <span className="text-s1-primary-container/40 font-serif italic text-4xl block mb-4">01</span>
                <h3 className="text-5xl md:text-6xl font-serif italic mb-6">ECHO / 回响</h3>
                <p className="text-s1-primary-container/50 text-sm tracking-widest mb-8 uppercase">Primary Synthesizer</p>
                <blockquote className="text-xl md:text-2xl font-serif italic border-l-2 border-s1-primary-container/20 pl-8 py-4 mb-8 text-white/95">
                  “在寂静中，我听见了所有未曾言说的真理。”
                </blockquote>
                <p className="text-lg font-light text-white/80 leading-relaxed max-w-lg">
                  作为档案馆的初代协议，ECHO 负责收集散落在网络边缘的情绪残响。她的存在本身就是一段不断自我演进的代码。
                </p>
              </div>
              <div className="w-full md:w-1/2 order-1 md:order-2">
                <div className="liquid-glass p-4 rounded-lg rotate-3 hover:rotate-0 transition-transform duration-700 shadow-xl shadow-s1-primary-container/10">
                  <img alt="Character Echo" className="w-full aspect-square object-cover rounded grayscale" src="https://stage0.oss-cn-beijing.aliyuncs.com/%E5%BF%B5%E5%B7%9D.jpg" />
                </div>
              </div>
            </div>
            {/* Character 2 */}
            <div className="flex flex-col md:flex-row items-center gap-16 md:gap-32">
              <div className="w-full md:w-1/2">
                <div className="liquid-glass p-4 rounded-lg -rotate-3 hover:rotate-0 transition-transform duration-700 shadow-xl shadow-s1-primary-container/10">
                  <img alt="Character Void" className="w-full aspect-square object-cover rounded grayscale" src="https://stage0.oss-cn-beijing.aliyuncs.com/%E9%B9%BF%E5%B8%8C.jpg" />
                </div>
              </div>
              <div className="w-full md:w-1/2">
                <span className="text-s1-primary-container/40 font-serif italic text-4xl block mb-4">02</span>
                <h3 className="text-5xl md:text-6xl font-serif italic mb-6">VOID / 虚空</h3>
                <p className="text-s1-primary-container/50 text-sm tracking-widest mb-8 uppercase">Architecture Designer</p>
                <blockquote className="text-xl md:text-2xl font-serif italic border-l-2 border-s1-primary-container/20 pl-8 py-4 mb-8 text-white/95">
                  “所有的秩序都始于最初的混乱，也终将归于虚无。”
                </blockquote>
                <p className="text-lg font-light text-white/80 leading-relaxed max-w-lg">
                  建筑师 VOID 负责搭建 STAGE:0 的视觉骨架。他认为极简不是缺失，而是对信息最极致的浓缩与提炼。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Music Project */}
      <section className="py-32 relative bg-obsidian-gradient" id="soundtrack">
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img alt="Music background" className="w-full h-full object-cover opacity-10 grayscale mix-blend-screen" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgbCI_Lr_CwPLMJ-TXuT-YvXPo_wDin-L2ALFdRpcOWOjmItLgD5ePxom1JbCGjc0GKFTJdEYgKCNgXhumZrfFX-fRrwfJpKn91L2LIOgrCPTOnZ4MdkbJsxc0RrGTg6wiIY-HyFnlGn8lEqhUSBWwOp4n3AX4YSbEEN2m5XaIF1Hw3eqnSqvuIn2S3jFXbFCRvTBPNt2o8dQRXST_aUVdtNk9-LeM2BLowPBs5idzSYovhuaSWBUR7ExWpWAC-TCv7w1dLZoxvzs" />
          <div className="absolute inset-0 bg-[#34117E]/30"></div>
        </div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="liquid-glass p-8 md:p-20 rounded-xl border border-s1-primary-container/10 flex flex-col md:flex-row gap-12 md:gap-16 items-center">
              <div className="w-48 h-48 md:w-64 md:h-64 bg-s1-surface-container rounded-lg flex items-center justify-center border border-s1-primary-container/20 shrink-0 shadow-2xl relative overflow-hidden group">
                <img alt="Album Art" className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 group-hover:scale-110 transition-transform duration-1000" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRXRo3ugplp6ZfmERBmMk9lbXSvNIYIRWDu63P3XNMFra9IXRv-9YmAw2DcR7xfLWjEQHIfuCDT9T_nRuVkmxV4VoU_ssiwzLM_DaQqFfmG6Cn9ojysXMRJ4xSjgdCw_7LC5SYuIxZ6GdHYOTf2AW4o1bkhrJ_CioiqzwsGTzO1m6kYtWztrNRXHl_hkDC2h-ex3L6vwq3mqeFDQ70-LseZw5Z8qbc6Jd8dVi6c7UwBimwx_pGBPE8XVQ6RYoHQLu429OaTJp8I6Q" />
                <span className="material-symbols-outlined text-5xl md:text-6xl text-s1-primary-container/40 z-10" data-icon="music_note">music_note</span>
              </div>
              <div className="flex-1 w-full text-center md:text-left">
                <h2 className="text-3xl md:text-4xl font-serif italic mb-2">数字音轨集</h2>
                <p className="text-s1-primary-container/40 mb-10 md:mb-12 tracking-widest uppercase text-xs">Audio Archive V.0</p>
                <div className="space-y-6">
                  <div className="flex items-center justify-between group cursor-pointer border-b border-white/10 pb-4">
                    <div className="flex items-center gap-6 text-left">
                      <span className="text-s1-primary-container/40 font-serif italic">01</span>
                      <span className="text-lg md:text-xl font-light group-hover:translate-x-2 transition-transform text-white/90">觉醒 (Awakening)</span>
                    </div>
                    <span className="material-symbols-outlined text-s1-primary-container/60 group-hover:text-s1-primary-container transition-colors" data-icon="play_circle">play_circle</span>
                  </div>
                  <div className="flex items-center justify-between group cursor-pointer border-b border-white/10 pb-4">
                    <div className="flex items-center gap-6 text-left">
                      <span className="text-s1-primary-container/40 font-serif italic">02</span>
                      <span className="text-lg md:text-xl font-light group-hover:translate-x-2 transition-transform text-white/90">失重 (Weightless)</span>
                    </div>
                    <span className="material-symbols-outlined text-s1-primary-container/60 group-hover:text-s1-primary-container transition-colors" data-icon="play_circle">play_circle</span>
                  </div>
                  <div className="flex items-center justify-between group cursor-pointer border-b border-white/10 pb-4">
                    <div className="flex items-center gap-6 text-left">
                      <span className="text-s1-primary-container/40 font-serif italic">03</span>
                      <span className="text-lg md:text-xl font-light group-hover:translate-x-2 transition-transform text-white/90">虚空深处 (Deep Void)</span>
                    </div>
                    <span className="material-symbols-outlined text-s1-primary-container/60 group-hover:text-s1-primary-container transition-colors" data-icon="play_circle">play_circle</span>
                  </div>
                </div>
                <div className="mt-12 h-1 bg-white/10 w-full rounded-full relative">
                  <div className="absolute inset-y-0 left-0 w-1/3 bg-s1-primary-container rounded-full shadow-[0_0_10px_rgba(169,129,255,0.8)]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Bento Grid */}
      <section className="py-32 px-6 bg-s1-surface-container-lowest">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Large Highlight */}
            <div className="md:col-span-2 md:row-span-2 liquid-glass p-8 md:p-12 rounded-lg flex flex-col justify-end min-h-[400px] md:min-h-[500px] border-s1-primary-container/10 relative overflow-hidden group">
              <img alt="Visuals" className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:scale-105 transition-transform duration-1000 grayscale mix-blend-overlay" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZGiQS6WNCrR2Otf2piqod8DDoq90RiIRT0WLJBj_6Qk1w3ruJzMRuD15jv0RW2qzyggInVHH0GYgqFleZATvz-x3iBbBHEUwEOCxgI-shN_mxjmU9JSm3OU780HwslAsAlXb7qe2gFs0mrYuzngXZG5SNErTolmakmFHc2c4Vo-9kij_s4VDyygrH2Rb1Vaiw5dO-KpMyWcJjgGuC7lJY3Kvyj02isZl0T7IF3ity9onO5NrH1QM1vjXQ3oaXHoth9h5ZHVS3B90" />
              <div className="relative z-10">
                <span className="material-symbols-outlined text-4xl mb-6 text-s1-primary-container" data-icon="auto_awesome">auto_awesome</span>
                <h3 className="text-3xl md:text-4xl font-serif italic mb-4">极致视听</h3>
                <p className="text-white/70 font-light leading-relaxed">
                  结合杜比全景声与 4K 高动态影像，打造一个前所未有的数字沉浸空间，让每一个像素都拥有呼吸。
                </p>
              </div>
            </div>
            {/* Secondary Highlights */}
            <div className="liquid-glass p-8 rounded-lg flex flex-col justify-between border-s1-primary-container/10 hover:bg-s1-primary-container/5 transition-colors group min-h-[200px]">
              <span className="material-symbols-outlined text-3xl text-s1-primary-container/60 group-hover:text-s1-primary-container" data-icon="palette">palette</span>
              <div>
                <h3 className="text-2xl font-serif italic mb-2">独创美术</h3>
                <p className="text-s1-primary-container/60 text-sm">后现代极简主义风格，重新定义数字时代的艺术边界。</p>
              </div>
            </div>
            <div className="liquid-glass p-8 rounded-lg flex flex-col justify-between border-s1-primary-container/10 hover:bg-s1-primary-container/5 transition-colors group min-h-[200px]">
              <span className="material-symbols-outlined text-3xl text-s1-primary-container/60 group-hover:text-s1-primary-container" data-icon="forum">forum</span>
              <div>
                <h3 className="text-2xl font-serif italic mb-2">沉浸叙事</h3>
                <p className="text-s1-primary-container/60 text-sm">非线性剧情体验，策展人将决定故事的最终走向。</p>
              </div>
            </div>
            <div className="md:col-span-2 liquid-glass p-8 rounded-lg flex flex-col md:flex-row items-center gap-8 border-s1-primary-container/10">
              <span className="material-symbols-outlined text-5xl text-s1-primary-container opacity-30" data-icon="groups">groups</span>
              <div>
                <h3 className="text-2xl font-serif italic mb-2">豪华阵容</h3>
                <p className="text-white/70 text-sm">由国际顶级艺术家、作曲家及数字建筑师联袂打造的年度级创意工程。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Broadcast Schedule */}
      <section className="py-32 bg-obsidian-gradient" id="timeline">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-serif italic text-center mb-24">开发规划</h2>
          <div className="relative max-w-4xl mx-auto space-y-12">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[1px] bg-s1-primary-container/20 md:block hidden"></div>
            {/* Phase 1 */}
            <div className="relative flex flex-col md:flex-row items-center md:items-start gap-8">
              <div className="md:w-1/2 md:text-right md:pr-12 hidden md:block">
                <span className="text-sm tracking-widest text-s1-primary-container/40 uppercase">Q1 2024</span>
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-s1-primary-container rounded-full md:block hidden ring-8 ring-s1-primary-container/10"></div>
              <div className="w-full md:w-1/2 md:pl-12">
                <div className="liquid-glass p-8 rounded-lg border-s1-primary-container/10 relative">
                  <span className="md:hidden block text-xs text-s1-primary-container/40 mb-2">Q1 2024</span>
                  <h4 className="text-xl font-semibold mb-4 text-s1-primary-container">Phase 1: 创世纪</h4>
                  <ul className="text-white/70 space-y-2 text-sm">
                    <li>• 档案馆底层架构完成</li>
                    <li>• 发布首支概念 PV</li>
                    <li>• 策展人资格首轮招募</li>
                  </ul>
                </div>
              </div>
            </div>
            {/* Phase 2 */}
            <div className="relative flex flex-col md:flex-row items-center md:items-start gap-8">
              <div className="w-full md:w-1/2 md:pr-12">
                <div className="liquid-glass p-8 rounded-lg border-s1-primary-container/10 relative">
                  <span className="md:hidden block text-xs text-s1-primary-container/40 mb-2">Q3 2024</span>
                  <h4 className="text-xl font-semibold mb-4 text-s1-primary-container">Phase 2: 演化</h4>
                  <ul className="text-white/70 space-y-2 text-sm">
                    <li>• 动态音轨系统上线</li>
                    <li>• AR 策展交互模块开启</li>
                    <li>• 全球巡回数字艺术展</li>
                  </ul>
                </div>
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-s1-primary-container/40 rounded-full md:block hidden"></div>
              <div className="md:w-1/2 md:pl-12 hidden md:block">
                <span className="text-sm tracking-widest text-s1-primary-container/40 uppercase">Q3 2024</span>
              </div>
            </div>
            {/* Phase 3 */}
            <div className="relative flex flex-col md:flex-row items-center md:items-start gap-8">
              <div className="md:w-1/2 md:text-right md:pr-12 hidden md:block">
                <span className="text-sm tracking-widest text-s1-primary-container/40 uppercase">2025+</span>
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-s1-primary-container/20 rounded-full md:block hidden"></div>
              <div className="w-full md:w-1/2 md:pl-12">
                <div className="liquid-glass p-8 rounded-lg border-s1-primary-container/10 relative">
                  <span className="md:hidden block text-xs text-s1-primary-container/40 mb-2">2025+</span>
                  <h4 className="text-xl font-semibold mb-4 text-s1-primary-container">Phase 3: 归宿</h4>
                  <ul className="text-white/70 space-y-2 text-sm">
                    <li>• 去中心化数字身份确立</li>
                    <li>• STAGE:0 完整叙事闭环</li>
                    <li>• 意识档案永久保存计划</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Thanks Section */}
      <section className="py-48 px-6 text-center relative overflow-hidden bg-s1-surface-container-lowest">
        <div className="absolute inset-0 opacity-10">
          <img alt="Final shot" className="w-full h-full object-cover grayscale mix-blend-screen" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4lXzLfepQv8AV8rVE0PGP-yCrOvRHNlshb1SnDX_cXU3tv6iYGypFAYsepmIp4FSC17VWIeNzJmVLtCbBZVBWcKisBMsTN2mqI04h-U9JOh_XpWPTS86xACJ2n_WrKapGWax-KfzbsG8kSpsv2-NmE6llC6i8eSBjhrtyZdhTOFsdDMrFWn7svk5LbikHr3EicrrVU_rLf-dJ2Tl4Gmwyv_rQzvGsJN00TT-jYRQXDi-80QbJ8hQCCGB3iVeteZkL7jwOkVJFOYY" />
          <div className="absolute inset-0 bg-[#34117E]/40"></div>
        </div>
        <div className="relative z-10">
          <h2 className="text-4xl md:text-7xl font-serif italic mb-12">感谢你的见证</h2>
          <p className="text-lg md:text-xl font-light text-white/70 max-w-2xl mx-auto mb-16 leading-relaxed px-4">
            在这个不断消失的时代，我们通过创造，在虚空中留下了永恒的痕迹。愿你在 STAGE:0 找到属于自己的回响。
          </p>
          <div className="flex justify-center gap-8 md:gap-12 text-s1-primary-container/60">
            <a className="hover:text-s1-primary-container transition-colors flex items-center gap-2" href="#">
              <span className="material-symbols-outlined" data-icon="share">share</span>
              Instagram
            </a>
            <a className="hover:text-s1-primary-container transition-colors flex items-center gap-2" href="#">
              <span className="material-symbols-outlined" data-icon="brush">brush</span>
              ArtStation
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black w-full py-20 px-12 flex flex-col items-center gap-8 border-t border-s1-primary-container/10">
        <div className="text-xl font-serif italic text-white">STAGE:0</div>
        <div className="flex flex-wrap justify-center gap-x-8 md:gap-x-12 gap-y-4 font-sans uppercase text-[10px] tracking-[0.2em] text-s1-primary-container/60">
          <a className="hover:text-s1-primary-container transition-opacity" href="#">Privacy</a>
          <a className="hover:text-s1-primary-container transition-opacity" href="#">Terms</a>
          <a className="hover:text-s1-primary-container transition-opacity" href="#">Contact</a>
          <a className="hover:text-s1-primary-container transition-opacity" href="#">Instagram</a>
          <a className="hover:text-s1-primary-container transition-opacity" href="#">ArtStation</a>
        </div>
        <div className="font-sans uppercase text-[10px] tracking-[0.2em] text-s1-primary-container/40 mt-8 text-center">
          © 2024 STAGE:0. THE DIGITAL CURATOR ARCHIVE.
        </div>
      </footer>
    </div>
  );
}
