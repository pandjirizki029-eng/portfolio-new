'use client'

import React, { useState, useEffect, useRef, useCallback } from 'react'
import { Terminal as TerminalIcon, Maximize2, Minus, X } from 'lucide-react'

type Command = {
  cmd: string
  output: React.ReactNode
}

const ASCII_ART = [
  "=====-:::::::::::=-:::::*************====----=+####%%%%%%%%%%*+=--------------------*=-----*+-------",
  "====----::::::::-+=::::*************====---=+#%%%%%%%%%%%%%%%%%##*-----------------*=-----*+--------",
  "===------::-=:--+=::::*************===----+%%%%%%%%%%%%%%%%%%%%%%#%#=-------------*=-----*+---------",
  "==-----:---+++++=:::-+++**********===----*%%###%%%%%%%%%%%%%%%%%%%%%%=-----------==-----*+----------",
  "=----::::-===++=:::-==+==++******===-----*#+**###%%%%%%%%%%%%%%%%%%%%%+---------*=-----#+-----------",
  "---------======:::-***+==+=+=***===----+#**++***#%%%%%%%%%%%%%%%%%%%%##=------=*=-----*=-----------=",
  "--------======--:=******+++===*===----*###++++++++*###%%%%%%%%%%%%%%%##===----#=-----#=-----------=#",
  "-------======:---**********++*===----+#*%*=+++==++++*#%%%%%%%%%%%%%%%%%#+====#=-----#=-----------=##",
  "------======----*************===-----+#*#====+++++++*##%%%%%%%%%%%%%%%%%+===*==---=#=-----------=###",
  "==---=========-*************===------*#*+===++++++****#%%%%%%%%%%%%%%%%%#+=*======#=-----------+####",
  "----=====--=--*************===---------====+++*****####%%%%%%%%%%%%%%%%%%+*====-=#===---------+#####",
  ":::=====-:---*************+===---------==+++++**##**#%%##%%%%%%%%%%%%%%%**==-===#=======-----+######",
  "=:=====-----+*++*********+===---------=++++++****##%##########%%%%%%%%%#*==-===*==========+=*#######",
  "-==+****#**#####***=-=***+==---------=++++++***#####%##########%%%#%%#+*==-=-=*===========-*########",
  "=+****##*#############*+*+=*=*=---====++++++*******###**########%#%##+*==-=-=*=======--==-*#########",
  "****###*###################++*+==+++==+++++*****#******#%%###%%#*+===*-----=*======-====-*##########",
  "***##%#*#########%#########*++*+++++++++++*****#++*+**#########*=-=++-----++==--===-===-*##########+",
  "*###%#***######%#######%%%#*++**+++**+++++******##****#######**+=+++-----++=--===--===-*##########==",
  "*##%%****####%######%%%%%%%#*++*#+****++++**###**#####+====+**++=++-----++=--===--==+-*##########-=*",
  "##%%#****##%########%%%%%%%%%****#***#*+*******#####*=**+++*******=----++-----======-##########*--++",
  "#%%%***#########%%%%%%%%%%%%%%%#**+%%%%%%%%%%*+++*%%%%%%%%%%**********++-----======-##########*--++=",
  "#%%#**#########%%%%%%%%%%%%%%%%%%%#%%%%%%%%%%%+==========++++*****+*******+---==-=-##########*=*=*+-",
  "%%%*#########%%%%%%%%%%%%%%%%%%%%%#%%%%%%%%%%%++++++++++++*+++**+++++***********+=##########*+*****+",
  "%%#########%%%%#%%%%%%%%%%%%%%%%%%#+++#*#+++++++++*****************+*************%#########*******+=",
  "%########%%%%%%%%%%%%%%%%%%%%%%%%%#+==+++======++********#######*****************%%%######+=+**#*+=-",
  "%#######%%%%#%%#%%%%%%%%%%%%%%%%%%#*=++++++=====++++++++**+==++*****************#%%%%####+=++**+=+*=",
  "%#######%%####%%%%###%%%%%%%%%%%%%#*=++++==+========++++++++****##*************%%%%%%%%#==+**=-=----",
  "########%%%####%%####%%%%%%%%%%%%%**+==================++++***##*************#%%%%%%%%%%*+++-=+=====",
  "#######%%%%%%%%%%%%%%%%%%%%#%%%%%%%%#############%%%%%%%%%%%%%#************#%%%%%%%%%%%%#+*-==--:===",
  "######%%%%%%%%%%%%%%%%%%%%#%%%%#%%%%%%%%%%%%%%%%%%%%%%%%%%%@@#***#+===+=#%%%%%%%%%%%%%%%*+===--:---=",
  "#####%%%%%%%%%%%%%%%%%%%%#%%%%%%%%##%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%#+=+--%%%%%%%%%%%%%%#+:==-------=",
  "####%%%%%%%%%%%%%%##*#*%%%%%%%%%%#%%%%%%%%%%%%%%%%%%%%@%%%%%%%%%%%%%#+:-#%%%%%%%%%%%%%%#=+=---:==-=-",
  "###%%%%%%%%%%%%%%%%%%%%#%%*#%%%%%%%%%%%%%%%%%%%%%%%%%@@%%%%%%%%%%%%%%%+##%%%%%%%%%%%%%%*+=--=-=---:-",
  "##%%%%%%%%%%%%+*%%%%%%%%%%%+***%%%%%%#%%#%%%%%%%%%%%@@@%%%%%%%%%%%%%%%%#%%%%%%%%%%%%%%%*=-=---=--:-=",
  "#%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%++=:--=----==",
  "%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@@@@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%#=-++=+=--==+=",
  "%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@@@@@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%*=+=-*+=--+===",
  "%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@@@@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%+===**+-=+=--+",
  "%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@@@@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%+=+**=--===-++",
  "%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@@@@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%#++*+=-==++=*+=",
  "%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%==+=--==+=++=-:",
  "%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%+------=*%%%%%%%%%%%%%%%%%%%%%%%%%+++==-==++++++-=",
  "%%%%%%%%%%%@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%*=---------=-*##%%%%%%%%%%%%%%%%%%%%*+++=-==++=*===++",
  "%%%%%%%%%%@@@@%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%=*=------====-*########%%%%%%%%%%%%%%=+*+--==+=+**====+",
  "%%%%%%%%%@@@@@%%%%%%%@@@%%%%%%%%%%%%%%%%%%#=-*=---+=---==-*##########****######*==*#+====++++*+-=-++",
  "%%%%%%%%%@@@@@@%@@@%%@@@%%%%%%%%%%%%%%%%%%=-*------+-===-#############++=====++===#*=-=+++++*===-++*",
  "%%%%%%%@@@@@@@@@@@@@@@@@@@@%%%%%%%%%%%%%%%-*------------##########+*#+=++=+=++=-=*+===+=++#*=====+++",
  "%%%%%%%@@@@@@@@@@@@@@@@@@@%%%%%%%%%%%%%%%+*---:-:::---:*#########+===--=+#**##=+++**++++++==+===++++"
].join('\n')

/* Compact ASCII emblem for mobile viewports (< md) */
const ASCII_ART_COMPACT = [
  "    .-------.    ",
  "   /  _____  \\   ",
  "  |  |  _  |  |  ",
  "  |  | |_| |  |  ",
  "  |  |  ___|  |  ",
  "  |  | |      |  ",
  "   \\ |_|  OS /   ",
  "    '-------'    ",
].join('\n')

function NeofetchOutput({ showWelcome }: { showWelcome?: boolean }) {
  return (
    <div className="flex flex-col xl:flex-row gap-4 xl:gap-8 items-start mb-5 mt-2">
      {/* Compact ASCII on mobile */}
      <div className="block md:hidden text-primary font-mono whitespace-pre text-[11px] leading-[1.15] select-none opacity-90 bg-white/[0.02] border border-[#30363d]/70 rounded-lg px-3 py-2">
        {ASCII_ART_COMPACT}
      </div>
      {/* Full portrait ASCII on md+ */}
      <div className="hidden md:block text-primary font-mono whitespace-pre text-[4px] leading-[1.2] select-none tracking-tighter opacity-85 shrink-0">
        {ASCII_ART}
      </div>

      <div className="text-[#8b949e] flex flex-col justify-center w-full">
        <div className="mb-3 inline-block">
          <span className="text-primary font-bold">pandji</span>
          <span className="text-[#c9d1d9]">@</span>
          <span className="text-primary font-bold">portfolio</span>
          <div className="h-px bg-[#30363d] w-full my-1" />
        </div>

        <div className="grid grid-cols-[78px_1fr] gap-x-2 gap-y-1 mb-4 text-xs sm:text-sm">
          <span className="text-primary font-bold">OS</span><span className="text-[#c9d1d9]">PandjiOS x86_64</span>
          <span className="text-primary font-bold">Host</span><span className="text-[#c9d1d9]">Portfolio Web Server</span>
          <span className="text-primary font-bold">Kernel</span><span className="text-[#c9d1d9]">5.15.0-1040-aws</span>
          <span className="text-primary font-bold">Uptime</span><span className="text-[#c9d1d9]">99.9% (Always Online)</span>
          {!showWelcome && (
            <>
              <span className="text-primary font-bold">Packages</span><span className="text-[#c9d1d9]">1337 (npm)</span>
            </>
          )}
          <span className="text-primary font-bold">Shell</span><span className="text-[#c9d1d9]">bash 5.1.16</span>
          <span className="text-primary font-bold">Theme</span><span className="text-[#c9d1d9]">Dot Matrix (Terminal)</span>
          {!showWelcome && (
            <>
              <span className="text-primary font-bold">CPU</span><span className="text-[#c9d1d9]">100x Engineer Brain</span>
              <span className="text-primary font-bold">Memory</span><span className="text-[#c9d1d9]">16GB / 32GB</span>
            </>
          )}
        </div>

        <div className="flex gap-1.5 mb-4">
          <div className="w-3 h-3 bg-[#1e1e1e]" />
          <div className="w-3 h-3 bg-[#f85149]" />
          <div className="w-3 h-3 bg-[#3fb950]" />
          <div className="w-3 h-3 bg-[#d29922]" />
          <div className="w-3 h-3 bg-[#58a6ff]" />
          <div className="w-3 h-3 bg-[#bc8cff]" />
          <div className="w-3 h-3 bg-[#39c5cf]" />
          <div className="w-3 h-3 bg-[#b1bac4]" />
        </div>

        {showWelcome && (
          <div className="space-y-0.5 text-xs sm:text-sm">
            <p className="text-[#c9d1d9]">Welcome to PandjiOS v1.0.0 (tty1)</p>
            <p>Type <span className="text-primary font-bold">&apos;help&apos;</span> to see available commands.</p>
            <p>Try typing <span className="text-primary font-bold">&apos;whoami&apos;</span> to start.</p>
          </div>
        )}
      </div>
    </div>
  )
}

const AUTO_CMD = 'neofetch'
const QUICK_COMMANDS = ['whoami', 'skills', 'socials', 'neofetch', 'help']

export function InteractiveTerminal() {
  const [history, setHistory] = useState<Command[]>([])
  const [input, setInput] = useState('')
  const [autoTypingText, setAutoTypingText] = useState('')
  const [bootPhase, setBootPhase] = useState<'idle' | 'typing' | 'ready'>('idle')

  const wrapperRef = useRef<HTMLDivElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const hasTriggeredRef = useRef(false)

  // Trigger auto-typing when terminal first enters viewport
  useEffect(() => {
    const el = wrapperRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTriggeredRef.current) {
          hasTriggeredRef.current = true
          const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          if (prefersReduced) {
            setHistory([{ cmd: AUTO_CMD, output: <NeofetchOutput showWelcome /> }])
            setBootPhase('ready')
          } else {
            setBootPhase('typing')
          }
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // Character-by-character auto-typing sequence
  useEffect(() => {
    if (bootPhase !== 'typing') return

    let idx = 0
    let timer: ReturnType<typeof setTimeout>

    const typeNext = () => {
      idx += 1
      setAutoTypingText(AUTO_CMD.slice(0, idx))
      if (idx < AUTO_CMD.length) {
        timer = setTimeout(typeNext, 68)
      } else {
        timer = setTimeout(() => {
          setHistory([{ cmd: AUTO_CMD, output: <NeofetchOutput showWelcome /> }])
          setAutoTypingText('')
          setBootPhase('ready')
        }, 260)
      }
    }

    timer = setTimeout(typeNext, 180)
    return () => clearTimeout(timer)
  }, [bootPhase])

  // Auto scroll to bottom for user commands, but keep initial boot neofetch visible from top on mobile
  useEffect(() => {
    if (!scrollContainerRef.current) return
    if (history.length > 1) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight
    } else if (history.length === 1) {
      scrollContainerRef.current.scrollTop = 0
    }
  }, [history, autoTypingText])

  const focusInput = () => {
    if (bootPhase === 'ready') {
      inputRef.current?.focus()
    }
  }

  const executeCommand = useCallback((rawCmd: string) => {
    const trimmedCmd = rawCmd.trim().toLowerCase()
    if (!trimmedCmd) return

    let output: React.ReactNode = null

    switch (trimmedCmd) {
      case 'whoami':
        output = (
          <div className="text-[#c9d1d9] space-y-2 mt-2 mb-4 text-xs sm:text-sm">
            <div className="font-bold text-lg sm:text-xl text-primary">Hii! Aku Panji</div>
            <p className="text-[#8b949e]">
              Nama lengkapku <span className="text-orange-400 font-semibold">Muhammad Pandji Ar Rizky Munib</span>.
            </p>
            <p className="text-[#8b949e]">
              Aku adalah seorang siswa jurusan <span className="text-sky-300">Sistem Informasi Jaringan dan Aplikasi (SIJA)</span> di SMK Telkom Sidoarjo.
            </p>
            <p className="text-[#8b949e]">
              Aku sangat tertarik dengan dunia <span className="text-purple-400">Linux, DevOps, dan Cloud Infrastructure</span>.
              Membangun sistem yang reliable dan secure adalah passion utamaku!
            </p>
          </div>
        )
        break
      case 'help':
        output = (
          <div className="text-[#8b949e] space-y-1 mt-2 mb-4 text-xs sm:text-sm">
            <p className="text-[#8b949e] mb-2">Available commands:</p>
            <div className="grid grid-cols-[90px_1fr] sm:grid-cols-[100px_1fr] gap-2 text-[#c9d1d9]">
              <span className="text-primary font-bold">whoami</span><span>Nampilin siapa aku sebenarnya</span>
              <span className="text-primary font-bold">neofetch</span><span>Tampilkan info sistem &amp; ASCII art</span>
              <span className="text-primary font-bold">skills</span><span>Lihat daftar skill dan tech stack</span>
              <span className="text-primary font-bold">socials</span><span>Daftar kontak dan sosial media</span>
              <span className="text-primary font-bold">sudo</span><span>???</span>
              <span className="text-primary font-bold">clear</span><span>Bersihkan layar terminal</span>
            </div>
          </div>
        )
        break
      case 'neofetch':
        output = <NeofetchOutput />
        break
      case 'skills':
        output = (
          <div className="text-[#8b949e] space-y-2 mt-2 mb-4 text-xs sm:text-sm">
            <p className="text-[#8b949e] mb-2">My Tech Stack:</p>
            <ul className="list-disc list-inside space-y-1 text-[#c9d1d9]">
              <li><span className="text-sky-400">OS:</span> Linux (Ubuntu, Debian)</li>
              <li><span className="text-blue-500">Containers:</span> Docker, Docker Compose</li>
              <li><span className="text-green-500">Web Server:</span> Nginx</li>
              <li><span className="text-purple-500">Frontend:</span> React, Next.js, TailwindCSS</li>
              <li><span className="text-orange-400">Cloud:</span> AWS, VPS (DigitalOcean)</li>
            </ul>
          </div>
        )
        break
      case 'socials':
        output = (
          <div className="text-[#8b949e] space-y-1 mt-2 mb-4 text-xs sm:text-sm">
            <p><span className="text-[#8b949e]">GitHub:</span> <a href="https://github.com/pandjirizki029-eng" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">github.com/pandjirizki029-eng</a></p>
            <p><span className="text-[#8b949e]">LinkedIn:</span> <a href="https://www.linkedin.com/in/pandji-rizki-927ba3421" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">linkedin.com/in/pandji-rizki-927ba3421</a></p>
            <p><span className="text-[#8b949e]">Instagram:</span> <a href="https://www.instagram.com/fyxx_jull?igsh=aXBrdTR6cGxjNnQx" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">instagram.com/fyxx_jull</a></p>
            <p><span className="text-[#8b949e]">Email:</span> <a href="mailto:pandjirizki24@gmail.com" className="text-primary hover:underline">pandjirizki24@gmail.com</a></p>
          </div>
        )
        break
      case 'sudo':
        output = (
          <div className="text-red-400 mt-2 mb-4 text-xs sm:text-sm">
            pandji is not in the sudoers file. This incident will be reported.
          </div>
        )
        break
      case 'clear':
        setHistory([{ cmd: AUTO_CMD, output: <NeofetchOutput showWelcome /> }])
        setInput('')
        return
      default:
        output = (
          <div className="text-red-400 mt-1 mb-4 text-xs sm:text-sm">
            Command not found: {trimmedCmd}. Type &apos;help&apos; for available commands.
          </div>
        )
    }

    setHistory((prev) => [...prev, { cmd: rawCmd, output }])
    setInput('')
  }, [])

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault()
    executeCommand(input)
  }

  return (
    <div
      ref={wrapperRef}
      className="w-full max-w-4xl mx-auto rounded-xl overflow-hidden border border-[#30363d] bg-[#0d1117] shadow-2xl font-mono text-sm shadow-black/40"
      onClick={focusInput}
    >
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#161b22] border-b border-[#30363d] select-none">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
          <div className="w-3 h-3 rounded-full bg-green-500/80" />
        </div>
        <div className="flex items-center gap-2 text-[#8b949e] text-xs font-semibold">
          <TerminalIcon size={14} />
          pandji@portfolio: ~
        </div>
        <div className="flex gap-3 text-[#8b949e]">
          <Minus size={14} className="hover:text-[#c9d1d9] cursor-pointer transition-colors" />
          <Maximize2 size={14} className="hover:text-[#c9d1d9] cursor-pointer transition-colors" />
          <X size={14} className="hover:text-[#c9d1d9] cursor-pointer transition-colors" />
        </div>
      </div>

      {/* Terminal Body */}
      <div
        ref={scrollContainerRef}
        className="p-4 sm:p-5 h-[420px] md:h-[500px] overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-foreground/10 scrollbar-track-transparent"
      >
        {bootPhase === 'idle' && (
          <div className="flex items-center gap-2 text-[#c9d1d9]">
            <div className="flex items-center gap-1">
              <span className="text-green-400 font-bold whitespace-nowrap">pandji@portfolio</span>
              <span className="text-[#c9d1d9]">:</span>
              <span className="text-blue-400 font-bold">~</span>
              <span className="text-[#c9d1d9]">$</span>
            </div>
            <span className="inline-block w-2 h-4 bg-primary animate-pulse" />
          </div>
        )}

        {bootPhase === 'typing' && (
          <div className="flex items-center gap-2 text-[#c9d1d9]">
            <div className="flex items-center gap-1">
              <span className="text-green-400 font-bold whitespace-nowrap">pandji@portfolio</span>
              <span className="text-[#c9d1d9]">:</span>
              <span className="text-blue-400 font-bold">~</span>
              <span className="text-[#c9d1d9]">$</span>
            </div>
            <span>{autoTypingText}</span>
            <span className="inline-block w-2 h-4 bg-primary animate-pulse" />
          </div>
        )}

        {history.map((item, i) => (
          <div key={i}>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[#c9d1d9] mb-1">
              <div className="flex items-center gap-1">
                <span className="text-green-400 font-bold whitespace-nowrap">pandji@portfolio</span>
                <span className="text-[#c9d1d9]">:</span>
                <span className="text-blue-400 font-bold">~</span>
                <span className="text-[#c9d1d9]">$</span>
              </div>
              <span className="break-all">{item.cmd}</span>
            </div>
            {item.output}
          </div>
        ))}

        {/* Interactive Input Line (shown after boot completes) */}
        {bootPhase === 'ready' && (
          <>
            <form onSubmit={handleCommand} className="flex flex-wrap sm:flex-nowrap items-center gap-x-2 gap-y-1 text-[#c9d1d9] mt-2">
              <div className="flex items-center gap-1">
                <span className="text-green-400 font-bold whitespace-nowrap">pandji@portfolio</span>
                <span className="text-[#c9d1d9]">:</span>
                <span className="text-blue-400 font-bold">~</span>
                <span className="text-[#c9d1d9]">$</span>
              </div>
              <input
                ref={inputRef}
                id="terminal-command-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="ketik command..."
                className="flex-1 min-w-[100px] w-full sm:w-auto bg-transparent outline-none border-none text-[#c9d1d9] placeholder:text-[#484f58] caret-primary"
                spellCheck="false"
                autoComplete="off"
                suppressHydrationWarning
              />
            </form>

            {/* Quick-tap command chips for effortless mobile & desktop interaction */}
            <div className="mt-4 pt-3 border-t border-[#21262d] flex flex-wrap items-center gap-2">
              <span className="text-[10px] uppercase tracking-wider text-[#6e7681]">Quick run:</span>
              {QUICK_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    executeCommand(cmd)
                  }}
                  className="rounded border border-[#30363d] bg-[#161b22] px-2.5 py-1 text-[11px] text-[#c9d1d9] transition-[border-color,color,transform] duration-150 hover:border-primary/60 hover:text-primary active:scale-[0.97]"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
