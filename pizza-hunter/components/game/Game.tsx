'use client'
import { useState, useEffect } from 'react'
import { useSettings } from '../useSettings'
import { gameSetup } from './utils/environment/gameSetup'
import { handleMovement } from './utils/interaction/handleMovement'
import { TypeUpdates } from './utils/environment/TypeUpdates'
import Player from './Player'
import Arrival from './Arrival'

export default function Game() {
    // Lógica geral do jogo:

    // Usa os valores de skin e bioma salvos
    const { skin, biome, changeAdvance } = useSettings()

    // Função para atualizar os estados de acordo com os valores passados na função em gameSetup()
    function updateStates({ map, playerPos, arrivalPos, loading }: TypeUpdates) {
        setMapa(map)
        setPlayerPosition(playerPos)
        setInitialPlayerPos(playerPos)
        setArrivalPosition(arrivalPos)
        setLoading(loading)
    }

    // Função para resetar o mapa e posições
    function resetGame() {
        setUrl('right')
        if (win.v) {
            // Se o player venceu, edita o bioma atual se necessário, "zera" o tempo e edita a vitória para falso
            setCountStep(0)
            setCurrentBiome(handleBiome)
            setTime(performance.now())
            setWin({ qtd: win.qtd, v: false })
        } else {
            // Caso contrário, continua contando o tempo atual, mas diminui pelo tempo de criação do novo mapa
            setTime(time - waitingTime)
        }
        // Reseta o mapa, o carregamento é ativado e começa a gerar um novo mapa
        setMapa([])
        setLoading(true)
        gameSetup(length, tiles, updateStates, waitingTime)
    }

    // Função para retornar o player para a posição inicial
    function returnPlayer() {
        setUrl('right')
        setPlayerPosition(initialPlayerPos)
    }

    // Função para lidar com a mudança de biomas
    function handleBiome() {
        // Executa se 'biome' for um array e se houver conteúdo dentro dele
        if (arrayBiome && arrayBiome.length > 0) {
            // Gera e retorna um bioma aleatório e exclui o mesmo da lista de biomas
            const newBiome = arrayBiome[Math.floor(Math.random() * arrayBiome.length)]
            setArrayBiome(arrayBiome.filter((b) => b != newBiome))
            return newBiome
        }
        // Retorna o bioma escolhido caso não tenha sido aleatório, caso contrário, retorna a última fase dos níveis aleatórios
        return !arrayBiome ? `${biome}` : 'error'
        // Obs.: typescript é BURRO!
        // precisei fazer essa gambiarra ai em cima pois o acerto estava errado
    }

    // Declaração de todos os estados e variáveis utilitárias
    const [mapa, setMapa] = useState<string[][]>([])
    const [playerPosition, setPlayerPosition] = useState<{ x: number, y: number } | null>(null)
    const [initialPlayerPos, setInitialPlayerPos] = useState<{ x: number, y: number } | null>(null)
    const [arrivalPosition, setArrivalPosition] = useState<{ x: number, y: number } | null>(null)
    const [url, setUrl] = useState('right')
    const [countStep, setCountStep] = useState(0)
    const [arrayBiome, setArrayBiome] = useState(Array.isArray(biome) ? [...biome] : null)
    const [currentBiome, setCurrentBiome] = useState<string | null>(null)
    const [win, setWin] = useState({ qtd: 0, v: false })
    const [time, setTime] = useState(0)
    const [loading, setLoading] = useState(true)
    const loadingAll = loading || !playerPosition || !arrivalPosition
    const waitingTime = 1000
    const length = 50

    const tiles = [
        { tile: 'grass', walkable: true },
        { tile: 'dirt', walkable: true },
        { tile: 'bush', walkable: false },
        { tile: 'rock', walkable: false },
        { tile: 'tree', walkable: false }
    ]

    /* Explicando useEffect:
        Hook do React usado para lidar com efeitos colaterais:
            - Fazer chamadas de API (requisições HTTP)
            - Assinaturas de eventos ou temporizadores
            - Manipulação direta do DOM
            - Mudanças em estados ou props que devem causar algum efeito, como animações
        Estrutura:
            useEffect(() => {
                código...
            }, [dependências])
            - efeito: função que executa o código
            - dependências: array opcional,
            o efeito será executado sempre que uma das dependências mudar,
            se o array for vazio, o efeito será executado somente uma vez, após a primeira renderização
    */

    // Efeito que edita o bioma atual se necessário, cria o mapa e posições e liga o timer
    useEffect(() => {
        setCurrentBiome(handleBiome)
        gameSetup(length, tiles, updateStates, waitingTime)
        setTime(performance.now())
    }, [])

    // Efeito que lida com eventos de digitação
    useEffect(() => {
        // Caso o mapa estiver carregando ou o jogador tiver vencido, "bloqueia" os eventos de digitação
        if (loading || win.v) return

        // Função que encapsula os eventos
        function handleKeydown(e: KeyboardEvent) {
            // Executa caso a posição do player e o bioma não forem nulos
            if (playerPosition && currentBiome) {
                // Armazena o valor da tecla pressionada em minúsculo
                const key = e.key.toLocaleLowerCase()

                // Lida com a movimentação do personagem pelo mapa
                handleMovement(playerPosition, key, mapa, currentBiome, tiles, setUrl, setPlayerPosition, countStep, setCountStep)

                // Reseta o jogo ou retorna o jogador para a posição inicial
                if (key == 'r') resetGame()
                if (key == 'e' && playerPosition != initialPlayerPos) returnPlayer()
            }
        }

        // Adiciona um evento ouvinte
        window.addEventListener('keydown', handleKeydown)
        // Retorna a função de limpeza que remove o ouvinte
        // usado para evitar vazamentos de memória e garante que eventos antigos não sejam acumulados
        return () => window.removeEventListener('keydown', handleKeydown)
    }, [mapa, playerPosition, currentBiome, loading, win])

    // Efeito que lida com a vitória
    useEffect(() => {
        // Caso tudo estiver carregado e o player tiver chegado ao objetivo, o jogador vence e a variação do tempo é calculada
        // Além disso, o tempo jogado e as vitórias são salvas
        if (!loadingAll && playerPosition.y == arrivalPosition.y && playerPosition.x == arrivalPosition.x) {
            const elapsedTime = Math.floor((performance.now() - time) / 1000)
            setWin({ qtd: win.qtd + 1, v: true })
            setTime(elapsedTime)
            changeAdvance(elapsedTime)
        }
    }, [playerPosition, arrivalPosition])

    // Caso tudo ainda não foi carregado, uma tela de carregamento é renderizada
    if (loadingAll) return (
        <div 
            className="loading"
            style={{
                backgroundImage: `url('images/maps/${currentBiome}/grass.png')`,
                backgroundSize: 'cover'
            }}
        ></div>
    )

    // Renderização da página:

    // Tamanho da janela de visualização, por cada "tile" (ou piso)
    const viewPortSize = 15

    // Calcula a metade do tamanho da janela, usado para centralizar o jogador
    // permitindo que ele veja aproximadamente a mesma quantidade de pisos a sua volta
    const halfWiewPort = Math.floor(viewPortSize / 2)

    // Calcula a linha dos eixos Y e X para onde a visualição começará
    /* Exemplos:
        - O tamanho da janela visível é 15, a metade aproximada é 7 e o tamanho do mapa é 20
        - O jogador está em x e y = 10
        - viewStartY = Math.max(0, Math.min(20 - 15, 10 - 7)) = Math.max(0, 3) = 3
        - viewStartX = Math.max(0, Math.min(20 - 15, 10 - 7)) = Math.max(0, 3) = 3
        - Nesse exemplo a visualização começa em (y: 3, x: 3) e exibe um grid de 15x15 (janela visível)
        ao redor dessa posição, dessa forma, o jogador será mostrado centralizado na tela, a menos que
        esteja perto das bordas do mapa, onde a visualização é ajustada para não ultrapassar
    */
    const viewStartY = Math.max(0, Math.min(mapa.length - viewPortSize, playerPosition.y - halfWiewPort))
    const viewStarX = Math.max(0, Math.min(mapa.length - viewPortSize, playerPosition.x - halfWiewPort))

    return (
        <>
            {win.v ? (
                <>
                    <div className="win">
                        <div className="flex flex-col gap-5">
                            <h1 className="text-yellow-500 text-5xl font-bold">You Win!!!</h1>
                            <div className="flex gap-8 justify-between">
                                <p>Tempo: {time}s</p>
                                <p>Vitórias: {win.qtd}</p>
                                <p>Passos: {countStep} passos</p>
                            </div>
                        </div>
                        <button className="button-info w-auto" onClick={resetGame}>PLAY AGAIN</button>
                    </div>
                </>
            ) : (
                <>
                    <div className="flex flex-col justify-between h-[300px] w-auto absolute bottom-5 right-5">
                        <button className="button-info w-[var(--d-button)]" onClick={returnPlayer}>INITIAL</button>
                        <button className="button-info w-[var(--d-button)]" onClick={resetGame}>RESET</button>
                    </div>
                </>
            )}
            <div>
                {mapa.slice(viewStartY, viewStartY + viewPortSize).map((line, idxLine) => (
                    <div className="flex" key={idxLine}>
                        {line.slice(viewStarX, viewStarX + viewPortSize).map((element, idxColumn) => {
                            const globalY = viewStartY + idxLine
                            const globalX = viewStarX + idxColumn
                            const isPlayerPosition = playerPosition.y == globalY && playerPosition.x == globalX
                            const isArrivalPosition = arrivalPosition.y == globalY && arrivalPosition.x == globalX

                            return (
                                <div
                                    className="w-11 h-11"
                                    key={idxColumn}
                                    style={{
                                        backgroundImage: `url('images/maps/${currentBiome}/${element}.png')`,
                                        backgroundSize: 'cover'
                                    }}
                                >
                                    {isPlayerPosition && <Player skin={skin} pos={url} />}
                                    {!win.v && isArrivalPosition && <Arrival map={currentBiome} />}
                                </div>
                            )
                        })}
                    </div>
                ))}
            </div>
        </>
    )
}
