'use client';

import { useState } from 'react';
import { Drum, X, Speech, ArrowUp, ArrowUpRight, FileAudio2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Tag {
  id: string;
  text: string;
  icon: React.ReactNode;
  color: string;
}

export default function MusicPrompt() {
  const [tags] = useState<Tag[]>([
    {
      id: '1',
      text: 'beatexample.mp3',
      icon: <FileAudio2 className="w-4 h-4" />,
      color: 'text-[#FFC247]'
    },
    {
      id: '2',
      text: 'drum1',
      icon: <Drum className="w-4 h-4" />,
      color: 'text-[#EDFF75]'
    }
  ]);
  const [hoveredChip, setHoveredChip] = useState<string | null>(null);

  return (
    <div className='flex flex-col gap-4 items-center'>
    <motion.div
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.5, type: 'spring', stiffness: 120, damping: 18 }}
      className="bg-[#212121] rounded-[44px] p-3 w-152 shadow-lg flex flex-col justify-center"
    >
      {/* Top Section - Tags/Chips */}
      <div className="flex gap-2 mb-4 flex-wrap justify-center">
        {tags.map((tag) => (
          <div
            key={tag.id}
            className={`relative flex items-center gap-2 pl-3 pr-3 py-1.5 rounded-full text-sm font-medium ${tag.color} border-2 border-[#3B3B3B] bg-transparent hover:bg-[#3B3B3B] hover:pr-6.5 opacity-50 hover:opacity-100 transition-all duration-200 ease-in-out cursor-pointer group`}
            onMouseEnter={() => setHoveredChip(tag.id)}
            onMouseLeave={() => setHoveredChip(null)}
          >
            {tag.icon}
            <span>{tag.text}</span>
            <AnimatePresence>
              {hoveredChip === tag.id && (
                <motion.button
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  exit={{ x: 20, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                  className="absolute right-1 top-1/2 -translate-y-1/2 hover:opacity-70 transition-opacity bg-[#3B3B3B] hover:bg-[#4E4E4E] rounded-full p-1 cursor-pointer"
                  style={{ display: 'flex' }}
                >
                  <X className="w-3 h-3" />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Wrapped Content */}
      <div className="bg-[#333333] rounded-[32px] p-2">
        {/* Middle Section - Text Input/Prompt */}
        <div className="mb-4 p-2">
          <p className="text-white text-base leading-relaxed">
            Build a drum pattern that&apos;s like{' '}
            <span className="bg-[#FFBC58]/15 text-[#FFC247] px-2 py-0.5 rounded-full font-medium">
              @beatexample.mp3
            </span>{' '}
            in the{' '}
            <span className="bg-[#E1FF35]/15 text-[#EDFF75] px-2 py-0.5 rounded-full font-medium">
              @drum1
            </span>{' '}
            track
          </p>
        </div>

        {/* Bottom Section - Actions */}
        <div className="flex justify-between items-center">
          <button className="flex items-center gap-2 hover:gap-3 px-4 h-10 bg-[#424242] hover:bg-[#4E4E4E] text-white rounded-full cursor-pointer transition-all duration-200 ease-in-out">
            <Speech className="w-5 h-5" />
            <span className="text-sm font-medium">Hum</span>
          </button>
          
          <button className="w-10 h-10 bg-white opacity-100 hover:opacity-70 text-black rounded-full flex items-center justify-center pb-0 hover:pb-1 cursor-pointer transition-all duration-200 ease-in-out">
            <ArrowUp className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </motion.div>
    {/* Attribution at the bottom */}
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 1, type: 'spring', stiffness: 120, damping: 18 }}
      className="bg-transparent font-mono text-black rounded-full px-3 py-0.5 flex flex-row opacity-100 hover:opacity-30 gap-1 items-center justify-center border-1 border-[#3B3B3B] transition-all duration-200 ease-in-out text-xs"
    >
      <a href="https://www.isnk.org" target="_blank" rel="noopener noreferrer" className='hover:underline'>By Israel Kamuanga</a>
      <ArrowUpRight className="w-4 h-4" />
    </motion.div>
    </div>
  );
} 