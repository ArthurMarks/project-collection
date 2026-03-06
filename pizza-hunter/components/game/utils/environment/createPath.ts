export function createPath(
    map: string[][],
    start: { y: number, x: number },
    goal: { y: number, x: number },
    walkableTiles: string[]
) {
    // Cria arrays para armazenar todo o caminho
    const pathPositions = []

    // Retorna 1, 0 ou -1, dependendo da diferença de posição entre o objetivo e o player
    // Necessário para identificar qual posição o player está em relação ao objetivo
    const deltaY = Math.sign(goal.y - start.y)
    const deltaX = Math.sign(goal.x - start.x)

    // Armazena as posições do player
    let currentY = start.y
    let currentX = start.x

    const random = Math.random() >= 0.5

    // Caso o número gerado atende a condição, executa a condição do y atual, senão do x atual
    // Para cada execução, é adicionado o caminho de x ou de y até chegar no x ou y do objetivo
    // A aleatoriedade serve para gerar caminhos menos genéricos
    while (random ? currentY != goal.y : currentX != goal.x) {
        if (random) currentY += deltaY
        else currentX += deltaX

        pathPositions.push({ y: currentY, x: currentX })
    }

    // Mesma coisa do código acima, mas troca a lógica de adição de caminhos
    // Se estava adicionando no x, vai passar a adicinar no y e vice-versa
    while (!random ? currentY != goal.y : currentX != goal.x) {
        if (!random) currentY += deltaY
        else currentX += deltaX

        pathPositions.push({ y: currentY, x: currentX })
    }
        
    // Gera o caminho, adicionando um piso andável aleatório
    pathPositions.forEach(pos => {
        map[pos.y][pos.x] = walkableTiles[Math.floor(Math.random() * walkableTiles.length)]
    })
}
