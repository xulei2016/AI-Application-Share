import React from 'react';
import { SlideData, SlideLayout } from '../types';
import { Check, BarChart3, Clock, FileText, Zap, Database, TrendingUp, Cpu } from 'lucide-react';

interface SlideProps {
  data: SlideData;
}

// Apple Style Gradient Text Highlight
const Highlight: React.FC<{ text: string }> = ({ text }) => {
  return (
    <span className="font-semibold text-apple-blue dark:text-pink-400">
      {text}
    </span>
  );
};

const Slide: React.FC<SlideProps> = ({ data }) => {
  
  const processContent = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return (
      <>
        {parts.map((part, i) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <Highlight key={i} text={part.slice(2, -2)} />;
          }
          return <span key={i} className="text-apple-text/90 dark:text-apple-darkText/90">{part}</span>;
        })}
      </>
    );
  };

  const renderLayout = () => {
    switch (data.layout) {
      case SlideLayout.TITLE:
        return (
          <div className="flex flex-col items-center justify-center h-full text-center relative p-20 z-10">
            {/* Subtle background element inside slide */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-blue-50/50 to-purple-50/50 dark:from-blue-900/20 dark:to-pink-900/20 rounded-full blur-3xl -z-10 animate-pulse-glow"></div>
            
            <div className="mb-8">
               <span className="inline-block px-4 py-1.5 rounded-full bg-black/5 dark:bg-white/10 text-apple-subtext dark:text-pink-300 text-sm font-medium tracking-wide mb-6 backdrop-blur-md">
                 INVESTMENT RESEARCH SYSTEM
               </span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold tracking-tight text-apple-text dark:text-white mb-6 leading-tight drop-shadow-sm">
              {data.title}
            </h1>
            
            <h2 className="text-3xl text-apple-subtext dark:text-gray-300 font-normal tracking-normal mb-16 max-w-3xl mx-auto leading-normal">
              {data.subtitle}
            </h2>
            
            <div className="flex flex-col gap-3 text-lg text-apple-subtext dark:text-gray-400 font-medium">
              {data.content.map((line, idx) => (
                <p key={idx}>{line}</p>
              ))}
            </div>
          </div>
        );

      case SlideLayout.TWO_COLUMNS:
        return (
          <div className="grid grid-cols-2 gap-16 h-full p-16 items-center z-10">
            <div className="flex flex-col justify-center h-full">
              <div className="mb-10">
                <h2 className="text-4xl font-bold text-apple-text dark:text-white mb-3 tracking-tight">
                  {data.title}
                </h2>
                {data.subtitle && <h3 className="text-xl text-apple-subtext dark:text-gray-400 font-normal">{data.subtitle}</h3>}
              </div>
              
              <div className="space-y-8">
                {data.content.map((line, idx) => {
                   if (line.trim().startsWith('-')) {
                     // Bullet points for challenges
                     return (
                        <div key={idx} className="bg-white/50 dark:bg-white/5 backdrop-blur-sm p-4 rounded-xl border border-white/60 dark:border-white/10 ml-4 hover:bg-white/80 dark:hover:bg-white/10 transition-colors">
                           <div className="flex items-start gap-3">
                             <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-pink-500 flex-shrink-0"></div>
                             <div className="text-base text-apple-text/80 dark:text-gray-300">
                               {processContent(line.replace('-', '').trim())}
                             </div>
                           </div>
                        </div>
                     )
                   }
                   return (
                    <div key={idx} className="flex items-start gap-4">
                      <div className="mt-2 w-1.5 h-1.5 rounded-full bg-apple-blue dark:bg-pink-500 flex-shrink-0 shadow-[0_0_8px_rgba(0,113,227,0.5)] dark:shadow-[0_0_8px_rgba(236,72,153,0.5)]"></div>
                      <div className="text-xl leading-relaxed text-apple-text/80 dark:text-gray-200 font-normal">
                        {processContent(line)}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div className="h-full max-h-[600px] flex items-center justify-center">
              <div className="relative w-full h-auto bg-white dark:bg-gray-900/50 p-3 rounded-2xl shadow-apple dark:shadow-neon ring-1 ring-black/5 dark:ring-white/10 rotate-1 hover:rotate-0 transition-all duration-700 ease-out backdrop-blur-md bg-opacity-80 dark:bg-opacity-80">
                {data.imageSrc && (
                  <img 
                    src={data.imageSrc} 
                    alt="Visual" 
                    className="rounded-xl w-full h-auto object-cover aspect-[4/3] grayscale hover:grayscale-0 transition-all duration-500"
                  />
                )}
                {data.imageCaption && (
                  <div className="absolute -bottom-8 left-0 w-full text-center text-sm font-medium text-apple-subtext dark:text-gray-500">
                    {data.imageCaption}
                  </div>
                )}
              </div>
            </div>
          </div>
        );

      case SlideLayout.BULLETS_LEFT_IMG:
        // Group content logic for Slide 3
        const groupedContent = [];
        let currentGroup: { title: string; items: string[] } | null = null;
        
        data.content.forEach((line) => {
          const isHeader = line.startsWith('**') && line.includes('**');
          if (isHeader) {
            if (currentGroup) groupedContent.push(currentGroup);
            currentGroup = { title: line.replace(/\*\*/g, ''), items: [] };
          } else if (line.trim().startsWith('-')) {
             if (currentGroup) {
               currentGroup.items.push(line);
             } else {
               // Fallback if no header yet
               groupedContent.push({ title: "", items: [line] });
             }
          } else {
             // Loose text
             if (currentGroup) groupedContent.push(currentGroup);
             groupedContent.push({ title: line, items: [] });
             currentGroup = null;
          }
        });
        if (currentGroup) groupedContent.push(currentGroup);

        return (
          <div className="grid grid-cols-12 gap-12 h-full p-16 items-center z-10">
            <div className="col-span-7 space-y-8">
              <div>
                <h2 className="text-4xl font-bold text-apple-text dark:text-white mb-2">{data.title}</h2>
                <h3 className="text-xl text-apple-subtext dark:text-gray-400 font-normal">{data.subtitle}</h3>
              </div>
              
              <div className="grid grid-cols-1 gap-6">
                {groupedContent.map((group, idx) => (
                   <div key={idx} className="bg-white/50 dark:bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/60 dark:border-white/10 shadow-sm hover:shadow-md transition-all duration-300 group">
                    {group.title && (
                      <div className="text-lg font-bold text-apple-text dark:text-pink-400 mb-3 flex items-center gap-2">
                        {idx === 0 ? <Clock size={18}/> : <Zap size={18}/>}
                        {group.title}
                      </div>
                    )}
                    <div className="space-y-2">
                      {group.items.map((item, i) => (
                        <div key={i} className="flex items-start gap-2 text-base text-apple-text/80 dark:text-gray-300">
                           <span className="mt-1.5 w-1 h-1 bg-apple-subtext dark:bg-gray-500 rounded-full flex-shrink-0"></span>
                           <span>{processContent(item.replace(/^- /, ''))}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="col-span-5 flex flex-col items-center justify-center">
               {data.imageSrc && (
                <div className="relative rounded-3xl overflow-hidden shadow-lg dark:shadow-neon ring-1 ring-black/5 dark:ring-white/10 w-full aspect-[3/4] group">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 flex items-end p-6">
                     <p className="text-white font-medium">AI Tools Comparison</p>
                  </div>
                  <img 
                    src={data.imageSrc} 
                    alt="Visual" 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
              )}
            </div>
          </div>
        );
        
      case SlideLayout.BULLETS_RIGHT_IMG:
         return (
          <div className="grid grid-cols-12 gap-12 h-full p-16 items-center z-10">
             <div className="col-span-5 flex flex-col items-center justify-center">
               {data.imageSrc && (
                <div className="w-full relative group">
                   <div className="absolute inset-0 bg-gray-200 dark:bg-pink-900/20 rounded-3xl transform translate-y-4 scale-95 -z-10 transition-transform duration-500 group-hover:translate-y-6 opacity-60"></div>
                   <div className="absolute inset-0 bg-gray-100 dark:bg-pink-800/20 rounded-3xl transform translate-y-2 scale-[0.98] -z-10 transition-transform duration-500 group-hover:translate-y-3 opacity-60"></div>
                   
                   <div className="rounded-3xl overflow-hidden shadow-apple dark:shadow-neon ring-1 ring-black/5 dark:ring-white/10 bg-white dark:bg-gray-900">
                    <img 
                        src={data.imageSrc} 
                        alt="Slide Visual" 
                        className="object-cover w-full h-auto opacity-90 group-hover:opacity-100 transition-opacity"
                    />
                   </div>
                  {data.imageCaption && (
                    <div className="mt-6 text-center text-sm font-medium text-apple-subtext dark:text-gray-400 bg-apple-gray dark:bg-white/5 inline-block px-4 py-1 rounded-full mx-auto w-full backdrop-blur-sm">
                        {data.imageCaption}
                    </div>
                  )}
                </div>
              )}
            </div>
            <div className="col-span-7 pl-8">
              <div className="mb-10">
                <h2 className="text-4xl font-bold text-apple-text dark:text-white mb-2">{data.title}</h2>
                <h3 className="text-xl text-apple-subtext dark:text-gray-400 font-normal">{data.subtitle}</h3>
              </div>
              <div className="space-y-6">
                {data.content.map((line, idx) => (
                   <div key={idx} className="flex items-start gap-4 group">
                    <div className="mt-1 text-apple-blue dark:text-pink-500 bg-blue-50 dark:bg-pink-500/10 p-1.5 rounded-full group-hover:bg-apple-blue group-hover:text-white dark:group-hover:bg-pink-500 dark:group-hover:text-white transition-all duration-300">
                      <Check size={14} strokeWidth={3} />
                    </div>
                    <div className="text-lg leading-relaxed text-apple-text/80 dark:text-gray-200">
                      {processContent(line)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case SlideLayout.PROCESS_FLOW:
        return (
          <div className="flex flex-col h-full p-16 z-10">
            <div className="mb-8 text-center">
              <h2 className="text-4xl font-bold text-apple-text dark:text-white mb-2">{data.title}</h2>
              <p className="text-lg text-apple-subtext dark:text-gray-400">{data.subtitle}</p>
            </div>
            
            <div className="flex-1 flex items-center justify-center">
              <div className="relative w-full max-w-5xl grid grid-cols-2 gap-4">
                {data.content.map((step, idx) => (
                  <div 
                    key={idx} 
                    className={`flex items-center gap-4 group ${idx === data.content.length - 1 ? 'col-span-2 justify-center' : ''}`}
                  >
                    {/* Step Number */}
                    <div className={`
                      w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 transition-all duration-300 shadow-sm
                      ${idx < 4 
                        ? 'bg-apple-text dark:bg-pink-500 text-white' 
                        : 'bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 text-apple-subtext dark:text-gray-300 group-hover:border-apple-blue dark:group-hover:border-pink-500 group-hover:text-apple-blue dark:group-hover:text-pink-400'}
                    `}>
                      {idx + 1}
                    </div>
                    
                    {/* Card */}
                    <div className={`
                      flex-1 p-4 rounded-xl border transition-all duration-300 backdrop-blur-sm
                       ${idx < 4 
                         ? 'bg-white/80 dark:bg-white/10 border-gray-200 dark:border-white/20 shadow-sm' 
                         : 'bg-apple-blue dark:bg-pink-500/20 text-white dark:text-pink-100 shadow-lg border-transparent dark:border-pink-500/50 hover:bg-apple-blue/90 dark:hover:bg-pink-500/30'}
                    `}>
                       <div className="text-base font-medium text-apple-text dark:text-gray-100">
                        {processContent(step)}
                       </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case SlideLayout.METRICS:
        return (
          <div className="flex flex-col h-full justify-center p-16 z-10">
            <div className="mb-16 text-center">
              <h2 className="text-5xl font-bold text-apple-text dark:text-white tracking-tight mb-3 drop-shadow-sm">{data.title}</h2>
              <p className="text-xl text-apple-subtext dark:text-gray-400">{data.subtitle}</p>
            </div>
            
            {/* Stunning Glass Prism Layout */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full px-4">
              {data.metrics?.map((metric, idx) => {
                const icons = [FileText, Database, Clock, TrendingUp];
                const Icon = icons[idx] || Zap;
                
                // Stunning Gradient Borders & Backgrounds
                const gradients = [
                  'from-blue-400 to-cyan-300 dark:from-blue-600 dark:to-cyan-500',
                  'from-purple-400 to-pink-300 dark:from-purple-600 dark:to-pink-500',
                  'from-amber-400 to-orange-300 dark:from-amber-600 dark:to-orange-500',
                  'from-emerald-400 to-teal-300 dark:from-emerald-600 dark:to-teal-500'
                ];
                
                const gradient = gradients[idx % 4];

                return (
                  <div 
                    key={idx} 
                    className="relative group perspective-1000 aspect-[4/5]"
                  >
                     <div className={`absolute inset-0 bg-gradient-to-br ${gradient} rounded-[32px] opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500`}></div>
                     
                     <div className="relative h-full bg-white/40 dark:bg-gray-900/60 backdrop-blur-2xl rounded-[32px] border border-white/60 dark:border-white/10 p-8 flex flex-col justify-between overflow-hidden hover:-translate-y-2 transition-transform duration-500 shadow-xl dark:shadow-2xl">
                        
                        {/* Decorative Top Highlight */}
                        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${gradient} opacity-80`}></div>
                        
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br ${gradient} text-white shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
                           <Icon size={28} strokeWidth={2.5} />
                        </div>
                        
                        <div>
                          <div className={`text-5xl lg:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-br ${gradient} mb-3 tracking-tighter`}>
                            {metric.value}
                          </div>
                          <div className="text-sm font-bold text-apple-subtext dark:text-gray-400 uppercase tracking-wider mb-3">
                            {metric.label}
                          </div>
                          <div className="text-base text-apple-text/80 dark:text-gray-300 leading-snug font-medium">
                            {metric.desc}
                          </div>
                        </div>
                     </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      case SlideLayout.CENTERED_CONTENT:
      default:
        // Custom logic for Slide 5 (Result/Flow)
        const isProcess = data.content.length === 3 && data.content[0].includes("输入");

        return (
          <div className="flex flex-col items-center justify-center h-full text-center space-y-12 p-16 z-10">
            <div>
               <h2 className="text-5xl font-bold text-apple-text dark:text-white mb-6">{data.title}</h2>
               <h3 className="text-2xl text-apple-subtext dark:text-gray-400 font-normal max-w-2xl mx-auto">{data.subtitle}</h3>
            </div>
            
            {isProcess ? (
              <div className="w-full grid grid-cols-3 gap-8">
                {data.content.map((line, idx) => {
                  const parts = line.split('：');
                  const title = parts[0].replace(/\*\*/g, '');
                  const desc = parts[1];
                  const icons = [Cpu, Check, TrendingUp];
                  const Icon = icons[idx] || Zap;

                  return (
                  <div key={idx} className="relative group">
                    <div className="h-full bg-white/60 dark:bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/60 dark:border-white/10 shadow-glass dark:shadow-none transition-all duration-500 hover:shadow-lg dark:hover:shadow-neon hover:-translate-y-2 flex flex-col items-center">
                      <div className="w-16 h-16 rounded-full bg-apple-blue/10 dark:bg-pink-500/20 flex items-center justify-center text-apple-blue dark:text-pink-400 mb-6 group-hover:scale-110 transition-transform">
                        <Icon size={32} />
                      </div>
                      <h4 className="text-xl font-bold text-apple-text dark:text-white mb-3">{title}</h4>
                      <div className="text-base leading-relaxed text-apple-text/80 dark:text-gray-300 text-left w-full">
                        {processContent(desc)}
                      </div>
                    </div>
                    {/* Arrow for flow */}
                    {idx < 2 && (
                       <div className="absolute top-1/2 -right-6 transform -translate-y-1/2 z-10 text-apple-subtext/30 dark:text-white/30 hidden lg:block">
                         <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                       </div>
                    )}
                  </div>
                )})}
              </div>
            ) : (
              <div className="space-y-6 max-w-3xl text-2xl text-apple-text/80 dark:text-gray-200 leading-relaxed font-normal">
                {data.content.map((line, idx) => (
                  <p key={idx}>
                    {processContent(line)}
                  </p>
                ))}
              </div>
            )}

            {data.imageSrc && !isProcess && (
              <div className="mt-8 rounded-2xl overflow-hidden shadow-apple dark:shadow-apple-dark ring-1 ring-black/5 dark:ring-white/10">
                   <img 
                    src={data.imageSrc} 
                    alt="Visual" 
                    className="max-h-[300px] object-cover"
                  />
              </div>
            )}
          </div>
        );
    }
  };

  return (
    <div className="w-full h-full relative text-left">
      {/* Background layer inside slide specifically for dark mode depth */}
      <div className="absolute inset-0 bg-white/40 dark:bg-black/40 z-0"></div>
      {renderLayout()}
      
      {/* Minimal Footer */}
      <div className="absolute bottom-8 right-8 left-8 flex justify-between items-center text-xs font-medium text-gray-400 dark:text-gray-600 z-20">
        <div>Invest Research System</div>
        <div>{data.id}</div>
      </div>
    </div>
  );
};

export default Slide;