import pygame

screen_width, screen_height = 800, 400
screen = pygame.display.set_mode((screen_width, screen_height))

# Código 1
class Player(pygame.sprite.Sprite):
    def __init__(self, position = (0, 0)):
        super().__init__()
        self.base_image = pygame.image.load('graphics/base/plane.png').convert_alpha()
        self.base_rect = self.base_image.get_rect(center=position)
        self.limit_box = self.base_rect.copy()
        self.hitbox = pygame.Rect(0, 0, 30, 30)
        self.hitbox.center = self.limit_box.center
        self.angle = 0
        self.y_speed = 5
        self.up_keys = [pygame.K_w, pygame.K_UP]
        self.down_keys = [pygame.K_s, pygame.K_DOWN]

        self.image = self.base_image
        self.rect = self.base_rect.copy()

    def movement(self):
        up_pressed = self.get_pressed(self.up_keys)
        down_pressed = self.get_pressed(self.down_keys)

        top_limit = self.limit_box.y <= 0 # True quando chegar no limite do topo
        bottom_limit = self.limit_box.y >= screen_height - self.limit_box.height # True quando chegar no limite do chão

        if up_pressed and down_pressed:
            self.angle = 0
        elif up_pressed and not top_limit:
            self.angle = 30
            self.limit_box.y = max(0, self.limit_box.y - self.y_speed)
        elif down_pressed and not bottom_limit:
            self.angle = -20
            self.limit_box.y = min(screen_height - self.limit_box.height, self.limit_box.y + self.y_speed)
        else:
            self.angle = 0
        self.hitbox.center = self.limit_box.center

        self.change_angle()

    def get_pressed(self, keys):
        get_keys = pygame.key.get_pressed()
        for key in keys:
            if get_keys[key]:
                return True
        return False

    def change_angle(self):
        self.image = pygame.transform.rotozoom(self.base_image, self.angle, 1)
        self.rect = self.image.get_rect(center=self.limit_box.center)

    def draw_hitbox(self):
        pygame.draw.rect(screen, 'darkgreen', self.limit_box, 5)
        pygame.draw.rect(screen, 'pink', self.hitbox, 5)

    def update(self):
        self.movement()
        self.draw_hitbox()

# Código 2
class Player(pygame.sprite.Sprite):
    def __init__(self, position = (0, 0)):
        super().__init__()
        self.base_image = pygame.image.load('graphics/base/plane.png').convert_alpha()
        self.base_rect = self.base_image.get_rect(center=position)
        self.limit_box = self.base_rect.copy()
        self.hitbox = pygame.Rect(0, 0, 30, 30)
        self.hitbox.center = self.limit_box.center
        self.angle = 0
        self.y_speed = 5

        self.image = self.base_image
        self.rect = self.base_rect.copy()

    def movement(self):
        keys = pygame.key.get_pressed()
        up = keys[pygame.K_w] or keys[pygame.K_UP]
        down = keys[pygame.K_s] or keys[pygame.K_DOWN]

        top_limit = self.limit_box.y <= 0 # True quando chegar no limite do topo
        bottom_limit = self.limit_box.y >= screen_height - self.limit_box.height # True quando chegar no limite do chão

        if up and down:
            self.angle = 0
        elif up and not top_limit:
            self.angle = 30
            self.limit_box.y = max(0, self.limit_box.y - self.y_speed)
        elif down and not bottom_limit:
            self.angle = -20
            self.limit_box.y = min(screen_height - self.limit_box.height, self.limit_box.y + self.y_speed)
        else:
            self.angle = 0
        self.hitbox.center = self.limit_box.center

        self.change_angle()

    def change_angle(self):
        self.image = pygame.transform.rotozoom(self.base_image, self.angle, 1)
        self.rect = self.image.get_rect(center=self.limit_box.center)

    def draw_hitbox(self):
        pygame.draw.rect(screen, 'darkgreen', self.limit_box, 5)
        pygame.draw.rect(screen, 'pink', self.hitbox, 5)

    def update(self):
        self.movement()
        self.draw_hitbox()

''' 
Definições:
    player = pygame.sprite.GroupSingle()
    player.add(Player((200,200)))
Comandos cujo game_active = True:
    player.draw(screen) => desenha em screen o objeto imagem com o retângulo rect definidos na classe
    player.update() => executa a função update de player
'''
