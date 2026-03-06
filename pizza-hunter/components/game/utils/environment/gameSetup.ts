import { createPath } from "./createPath"
import { generateRandomPositions } from "./generateRandomPositions"
import { TypeUpdates } from "./TypeUpdates"

export function gameSetup(
    length: number,
    tiles: { tile: string, walkable: boolean }[],
    updateStates: ({ map, playerPos, arrivalPos, loading }: TypeUpdates) => void,
    wait: number
) {
    // Adiciona um delay de wait segundos para criar a tela de carregamento
    setTimeout(() => {
        // Filtra os nomes dos pisos andáveis e não andáveis
        const walkableTiles = tiles.filter((t) => t.walkable).map((t) => t.tile)
        const unwalkableTiles = tiles.filter((t) => !t.walkable).map((t) => t.tile)

        // Cria o mapa com elementos aleatórios
        const newMapa = Array.from({ length }, () =>
            Array.from({ length }, () => 
                Math.random() <= 0.3
                    ? unwalkableTiles[Math.floor(Math.random() * unwalkableTiles.length)]
                    : walkableTiles[Math.floor(Math.random() * walkableTiles.length)]
            )
        )

        // Gera posições aleatórias para o player e o objetivo
        // Esse é um exemplo de desestruturação de objeto
        const { playerPos, arrivalPos } = generateRandomPositions(newMapa, unwalkableTiles)

        // Cria um caminho do player até o objetivo
        createPath(newMapa, playerPos, arrivalPos, walkableTiles)

        // Chama a função `updateStates` para atualizar os estados
        updateStates({ map: newMapa, playerPos, arrivalPos, loading: false })
    }, wait)
}
