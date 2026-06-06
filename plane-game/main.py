import pygame
from sys import exit
from os import listdir, path
from random import randint, choice

def display_score():
    current_time = int((pygame.time.get_ticks() - start_time) / 100)
    score_surf = test_font.render(f'Score: {current_time}', False, 'white')
    score_box = score_surf.get_rect(center = (400, 50))
    screen.blit(score_surf, score_box)
    return current_time

def obstacle_movement(obstacle_list):
    new_list = []

    for obstacle in obstacle_list:
        if obstacle['type'] == 'pigeon':
            screen.blit(pigeon_surf, obstacle['box'])
        else: 
            screen.blit(seagull_surf, obstacle['box'])

        if game_active:
            obstacle['box'].x -= 5
            #pygame.draw.rect(screen, 'blue', obstacle['box'], 5) # hitbox do obstáculo

        if obstacle['box'].right > 0:
            new_list.append(obstacle)
  
    return new_list

def collisions(player, obstacles):
    if obstacles:
        for obstacle in obstacles:
            if player.colliderect(obstacle['box']):
                return False
    return True

# Initial
pygame.init()
screen_width, screen_height = 800, 400
screen = pygame.display.set_mode((screen_width, screen_height))
pygame.display.set_caption('Plane Game')
clock = pygame.time.Clock()
BASE_DIR = path.dirname(path.abspath(__file__))
test_font = pygame.font.Font(path.join(BASE_DIR, 'fonts', 'PressStart2P.ttf'), 30)
game_active = True
start_time = 0
score = 0

# Game background
sky_surf = pygame.image.load(path.join(BASE_DIR, 'graphics/backgrounds', '3.jpg')).convert()
bg_width = sky_surf.get_width()
bg_pos = 0

### Obstacles

# Pigeon
pigeon_path = path.join(BASE_DIR, 'graphics/pigeon')
pigeon_frames_list = []
for archive in listdir(pigeon_path):
    if archive.endswith('.png'):
        img = pygame.image.load(path.join(pigeon_path, archive)).convert_alpha()
        pigeon_frames_list.append(img)
pigeon_index = 0
pigeon_surf = pigeon_frames_list[pigeon_index]

# Seagull
seagull_path = path.join(BASE_DIR, 'graphics/seagull')
seagull_frames_list = []
for archive in listdir(seagull_path):
    if archive.endswith('.png'):
        img = pygame.image.load(path.join(seagull_path, archive)).convert_alpha()
        seagull_frames_list.append(img)
seagull_index = 0
seagull_surf = seagull_frames_list[seagull_index]

obstacle_box_list = []

# Player
player_surf = pygame.image.load(path.join(BASE_DIR, 'graphics/player', 'plane.png')).convert_alpha()
player_box = pygame.Rect(0, 0, 30, 30) # caixa de colisão com os pássaros
player_box.center = (80, 200)
limit_player_box = player_surf.get_rect(center = player_box.center) # caixa de colisão com as bordas
player_angle = 0

# Defeat
defeat_surf = pygame.Surface((screen_width, screen_height), pygame.SRCALPHA)
defeat_surf.fill((0, 0, 0, 100))
restart_surf = test_font.render('Play again', False, 'white')
restart_box = restart_surf.get_rect(center = (400, 200))
button_color = 0

# Timer
obstacle_timer = pygame.USEREVENT + 1
pygame.time.set_timer(obstacle_timer, 1500)

pigeon_animation_timer = pygame.USEREVENT + 2
pygame.time.set_timer(pigeon_animation_timer, 100)

seagull_animation_timer = pygame.USEREVENT + 3
pygame.time.set_timer(seagull_animation_timer, 200)

while True:
    # Geral
    keys = pygame.key.get_pressed()
    restart_hover = restart_box.collidepoint(pygame.mouse.get_pos())

    # Events
    for event in pygame.event.get():
        if event.type == pygame.QUIT or keys[pygame.K_ESCAPE]:
            pygame.quit()
            exit()
        if game_active:
            if event.type == obstacle_timer:
                obstacle_surf = choice([pigeon_surf, seagull_surf])
                obstacle_box = obstacle_surf.get_rect()
                margin_x, margin_y = 200, 10

                x = randint(screen_width + obstacle_box.width, screen_width + obstacle_box.width + margin_x)
                y = randint(margin_y, screen_height - obstacle_box.height - margin_y)

                obstacle_box.topleft = (x, y)
                obstacle_box_list.append({ 
                    'type': 'pigeon' if obstacle_surf == pigeon_surf else 'seagull', 
                    'box': obstacle_box 
                })
            if event.type == pigeon_animation_timer:
                pigeon_index = (pigeon_index + 1) % len(pigeon_frames_list)
                pigeon_surf = pigeon_frames_list[pigeon_index]
            if event.type == seagull_animation_timer:
                seagull_index = (seagull_index + 1) % len(seagull_frames_list)
                seagull_surf = seagull_frames_list[seagull_index]
        else:
            if (restart_hover and event.type == pygame.MOUSEBUTTONUP and event.button == 1) or (keys[pygame.K_RETURN]):
                bg_pos = 0
                obstacle_box_list.clear()
                limit_player_box.center = (80, 200)
                game_active = True
                start_time = pygame.time.get_ticks()
                pygame.mouse.set_cursor(pygame.SYSTEM_CURSOR_ARROW)
                button_color = 0
                player_angle = 0

    if game_active:
        # Sky
        bg_pos -= 1
        if bg_pos <= -bg_width:
            bg_pos = 0
        screen.blit(sky_surf, (bg_pos, 0))
        screen.blit(sky_surf, (bg_pos + bg_width, 0))

        # Obstacles
        obstacle_box_list = obstacle_movement(obstacle_box_list)

        # Player
        up = keys[pygame.K_w] or keys[pygame.K_UP]
        down = keys[pygame.K_s] or keys[pygame.K_DOWN]
        top_limit = limit_player_box.y <= 0
        bottom_limit = limit_player_box.y >= screen_height - limit_player_box.height
  
        if up and down:
            #player_angle = max(0, player_angle - 5) if player_angle > 0 else min(player_angle + 3, 0)
            player_angle = 0
        elif up and not top_limit:
            limit_player_box.y = max(0, limit_player_box.y - 5) # limite -> limit_player_box.top = 0
            #player_angle = min(player_angle + 3, 30)
            player_angle = 30
        elif down and not bottom_limit:
            limit_player_box.y = min(screen_height - limit_player_box.height, limit_player_box.y + 5) # limite -> limit_player_box.bottom = screen_height
            #player_angle = max(player_angle - 5, -20)
            player_angle = -20
        else:
            #player_angle = max(0, player_angle - 5) if player_angle > 0 else min(player_angle + 3, 0)
            player_angle = 0
        player_box.center = limit_player_box.center

        rot_player_surf = pygame.transform.rotozoom(player_surf, player_angle, 1)
        rot_player_box = rot_player_surf.get_rect(center = limit_player_box.center)

        screen.blit(rot_player_surf, rot_player_box)
        #pygame.draw.rect(screen, 'red', player_box, 5) # hitbox do planador
        #pygame.draw.rect(screen, 'yellow', limit_player_box, 5) # hitbox dos limites do planador
        
        # Score
        #score = display_score() # exibe o score a cada interação e ao mesmo tempo armazena o score atual à variável

        # Collision
        game_active = collisions(player_box, obstacle_box_list)
    else:
        screen.blit(sky_surf, (bg_pos, 0))
        screen.blit(sky_surf, (bg_pos + bg_width, 0))
        obstacle_movement(obstacle_box_list)
        screen.blit(rot_player_surf or player_surf, rot_player_box or player_box)
        screen.blit(defeat_surf, (0, 0)) # A partir daqui, a tela preta já não sobrepõe

        cursor = pygame.SYSTEM_CURSOR_HAND if restart_hover else pygame.SYSTEM_CURSOR_ARROW
        button_color = min(button_color + 12, 130) if restart_hover else max(0, button_color - 10)
        
        pygame.mouse.set_cursor(cursor)

        score_surf = test_font.render(f'Score: {score}', False, 'white')
        score_box = score_surf.get_rect(center = (400, 80))

        pygame.draw.rect(screen, (button_color, button_color, 255), restart_box, 0, 10)
        screen.blit(restart_surf, restart_box)
        screen.blit(score_surf, score_box)
    pygame.display.update()
    clock.tick(60)
