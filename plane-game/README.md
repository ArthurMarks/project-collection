# Plane Game ✈

Projeto de um jogo feito com [Pygame](https://www.pygame.org/docs/).
![Gameplay](./docs/gameplay.gif)

## Objetivos

- Testar/criar jogos desktop;
- Entender técnicas e bibliotecas utilizadas em jogos desse tipo;
- Aprimorar efeitos de animação em jogos 2D.

## Funcionamento

O jogador controla um planador (avião de papel) e precisa desviar dos pássaros que vão em direção a ele. Durante a sobrevivência, o jogo contabiliza pontos até que o planador colida com algum pássaro. Quando o último ocorre, o jogo acaba e revela sua pontuação.<br>
Caso o jogo for reiniciado, o jogador retorna à posição inicial e sua pontuação volta para a estaca 0. Você pode recomeçar quantas vezes quiser!<br>
O jogo não possui uma pontuação máxima, ou seja, seu objetivo é conseguir desviar dos pássaros pelo máximo de tempo que você conseguir!

### Controles
| Tecla |  Ação  |
|   -   |   -   |
| W / ⬆ |  Subir  |
| S / ⬇ |  Descer  |
|  ESC  |  Fechar o jogo  |
| ENTER |  Reiniciar após derrota  |

## Inspiração

Minha ideia inicial era desenvolver um jogo para computador que fosse leve e que não necessite de Internet para ser jogado. Tendo isso em mente, pensei em mesclar dois jogos: Flappy Bird e T-Rex Game. Pensei em pegar uma pontuação que varia com o tempo do jogo T-Rex e a mecânica de voo com o Flappy, além de manter os cenários, personagens e obstáculos em formas mais pixeladas, estilo que é comum em ambos os jogos.

## Compatibilidade

O jogo foi desenvolvido para ambiente desktop utilizando como linguagem base o [Python](https://www.python.org/). É necessário baixar o projeto localmente e executá-lo para jogar.

### Versões do último teste

`Python: Python 3.11.0`<br>
`Pygame: 2.6.1`

### Obrigado pela atenção e bom jogo! ⤵✈⤴