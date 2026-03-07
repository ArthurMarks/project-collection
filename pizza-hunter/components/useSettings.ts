import { useState, useEffect } from "react"

export function useSettings() {
    const skins = ['cat', 'mumy', 'ice', 'demon', 'angel', 'jake']
    const maps = ['random', 'classic', 'winter', 'autumn', 'spring', 'desert', 'lava', 'candy', 'halloween']
    const musics = ['defender', 'hornet', 'mantis']

    // Verifica se a aplicação está renderizando no lado cliente
    const isClient = typeof window != 'undefined'

    // Recupera o valor do sessionStorage se existir, caso contrário, usa o valor inicial
    const [skin, setSkin] = useState(() => {
        if (!isClient) return skins[0]
        const savedSkin = sessionStorage.getItem("skin")
        // Retorna o primeiro valor que for verdadeiro (esquerda para a direita)
        return savedSkin || skins[0]
    })

    const [map, setMap] = useState(() => {
        if (!isClient) return maps[0]
        const savedMap = sessionStorage.getItem("map")
        return savedMap || maps[0]
    })

    const [music, setMusic] = useState(() => {
        if (!isClient) return musics[0]
        const savedMusic = sessionStorage.getItem("music")
        return savedMusic || musics[0]
    })

    const [advances, setAdvances] = useState(() => {
        try {
            // Tenta converter o valor salvo no localStorage, caso contrário, executa o outro bloco
            const savedAdvances = localStorage.getItem("advances")
            return savedAdvances ? JSON.parse(savedAdvances) : { t: 0, win: 0 }
        } catch (error) {
            console.error(`Erro ao recuperar 'advances' em localStorage: ${error}`)
            return { time: 0, win: 0 }
        }
    })

    const biome = map == 'random' ? maps.filter((m) => m != 'random') : map

    useEffect(() => {
        // Salva as mudanças de mapa, personagem e música
        sessionStorage.setItem("skin", skin)
        sessionStorage.setItem("map", map)
        sessionStorage.setItem("music", music)

        // Salva o progresso
        localStorage.setItem("advances", JSON.stringify(advances))
    }, [skin, map, music, advances])

    // Funções que lidam com a alteração de skin, mapa e salvamento de progresso
    function changeSkin() {
        setSkin((prevSkin) => skins[(skins.indexOf(prevSkin) + 1) % skins.length])
    }

    function changeMap() {
        setMap((prevMap) => maps[(maps.indexOf(prevMap) + 1) % maps.length])
    }

    function changeMusic() {
        setMusic((prevMusic) => musics[(musics.indexOf(prevMusic) + 1) % musics.length])
    }

    function changeAdvance(time: number) {
        setAdvances({ t: advances.t + time, win: advances.win + 1 })
    }

    return { skin, map, biome, advances, music, musics, changeSkin, changeMap, changeAdvance, changeMusic }
}
