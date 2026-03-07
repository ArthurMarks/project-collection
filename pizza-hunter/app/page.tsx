'use client'
import { useState, useEffect, useRef } from "react"
import { useSettings } from "@/components/useSettings"
import Main from "@/components/main/Main"
import Settings from "@/components/main/Settings"
import Credits from "@/components/main/Credits"
import Game from "@/components/game/Game"

export default function Home() {
  // Elementos para lidar com o áudio
  const { music, musics, changeMusic } = useSettings()
  const audioRefs = useRef<{ [key: string]: HTMLAudioElement | null }>({})
  const [isMusicOn, setIsMusicOn] = useState(false)

  // Função que alterna entre tocar e não tocar o áudio
  function toggleMusic() {
    setIsMusicOn(!isMusicOn)
  }

  // Efeito que lida diretamente com o áudio
  useEffect(() => {
    Object.values(audioRefs.current).forEach((audio) => {
      if (audio) {
        if (!audio.src.includes(music)) {
          // Reinicia a música somente se ela for trocada
          audio.currentTime = 0
        }
        // Pausa todas as músicas antes de começar a próxima
        audio.pause()
      }
    })

    // Se a música estiver ligada, toca a música
    if (audioRefs.current[music]) {
      if (isMusicOn) {
        audioRefs.current[music]?.play()
      } else {
        audioRefs.current[music]?.pause()
      }
    }
  }, [isMusicOn, music])

  // Utilitários para lidar com a troca de componentes
  const [currentPath, setCurrentPath] = useState<'main' | 'settings' | 'credits' | 'game'>('main')
  const changePath = {
    main: () => setCurrentPath('main'),
    settings: () => setCurrentPath('settings'),
    credits: () => setCurrentPath('credits'),
    game: () => setCurrentPath('game')
  }

  const paths = {
    main: <Main changePath={changePath} />,
    settings: (
      <Settings>
        <>
          <button onClick={changeMusic} className="option bg-red-500">
            Trocar música
            <p>{music}</p>
          </button>
          <button onClick={toggleMusic} className="option bg-red-300">
            {isMusicOn ? 'Desativar' : 'Ativar'} música
          </button>
        </>
      </Settings>
    ),
    credits: <Credits />,
    game: <Game />
  }


  // Efeito que adiciona um 'retornar ao menu' para a tecla escape
  useEffect(() => {
    function handleKeydown(e: KeyboardEvent) {
      if (e.key.toLowerCase() == 'escape' && currentPath != 'main') {
        setCurrentPath('main')
      }
    }

    window.addEventListener('keydown', handleKeydown)
    return () => window.removeEventListener('keydown', handleKeydown)
  }, [currentPath])

  return (
    <>
      <div className="w-full h-screen flex flex-col justify-center items-center p-7 gap-6">
        {currentPath != 'main' && (
          <>
            <button className="button-info w-[var(--d-button)] absolute top-5 left-5" onClick={changePath.main}>
              BACK
            </button>
          </>
        )}
        {paths[currentPath]}
      </div>
      {musics.map((music) => (
        <audio
          loop
          ref={(e) => {
            audioRefs.current[music] = e
          }}
          key={music}
          src={`musics/${music}.mp3`}
          preload="auto"
        />
      ))}
    </>
  )
}
