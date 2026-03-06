export function generateRandomPositions(map: string[][], unwalkableTiles: string[]) {
    let playerPos, arrivalPos

    // Gera uma posição para o player onde haja blocos andáveis
    do {
        playerPos = { y: Math.floor(Math.random() * map.length), x: Math.floor(Math.random() * map.length) }
    } while (unwalkableTiles.includes(map[playerPos.y][playerPos.x]))

    // Mesma coisa do player para o objetivo, mas também garante que a posição de ambos sejam distintas
    do {
        arrivalPos = { y: Math.floor(Math.random() * map.length), x: Math.floor(Math.random() * map.length) }
    } while (
        (arrivalPos.y == playerPos.y && arrivalPos.x == playerPos.x) 
        || unwalkableTiles.includes(map[arrivalPos.y][arrivalPos.x])
    )

    return { playerPos, arrivalPos }
}
