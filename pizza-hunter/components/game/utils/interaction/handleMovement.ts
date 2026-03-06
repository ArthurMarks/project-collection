export function handleMovement(
    currentPosition: { x: number, y: number },
    key: string,
    mapa: string[][],
    biome: string,
    tiles: { tile: string, walkable: boolean }[],
    setUrl: (url: string) => void,
    setPlayerPosition: (playerPosition: { x: number, y: number }) => void,
    countStep: number,
    setCountStep: (countstep: number) => void
) {
    const walkableTiles = tiles.filter((t) => t.walkable).map((t) => t.tile)

    // Cria uma cópia de currentPosition para evitar uma mudança direta
    const newPosition = { ...currentPosition}

    // Caso o bioma seja error, "inverte os controles", caso contrário os controles ficam normais
    const arrows = biome == 'error'
        ? { up: ['s', 'arrowdown'], down: ['w', 'arrowup'], right: ['a', 'arrowleft'], left: ['d', 'arrowright'] }
        : { up: ['w', 'arrowup'], down: ['s', 'arrowdown'], right: ['d', 'arrowright'], left: ['a', 'arrowleft'] }

    // Verificações de teclas:
    // Verifica qual tecla foi clicada e de acordo com isso, troca a skin para a posição que será movida
    // Caso a posição que se deseja ir não ultrapasse o mapa e seja um bloco andável, o player move para essa direção
    if (arrows.up.includes(key)) {
        setUrl('back')
        if (newPosition.y > 0 && walkableTiles.includes(mapa[newPosition.y - 1][newPosition.x])) {
            newPosition.y--
            setCountStep(countStep + 1)
        }
    } else if (arrows.down.includes(key)) {
        setUrl('right')
        if (newPosition.y < mapa.length - 1 && walkableTiles.includes(mapa[newPosition.y + 1][newPosition.x])) {
            newPosition.y++
            setCountStep(countStep + 1)
        }
    } else if (arrows.right.includes(key)) {
        setUrl('right')
        if (newPosition.x < mapa.length - 1 && walkableTiles.includes(mapa[newPosition.y][newPosition.x + 1])) {
            newPosition.x++
            setCountStep(countStep + 1)
        }
    } else if (arrows.left.includes(key)) {
        setUrl('left')
        if (newPosition.x > 0 && walkableTiles.includes(mapa[newPosition.y][newPosition.x - 1])) {
            newPosition.x--
            setCountStep(countStep + 1)
        }
    }

    // Atualiza a posição do player se necessário
    setPlayerPosition(newPosition)
}
