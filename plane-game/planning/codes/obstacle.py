import pygame
from os import listdir, path

score = 100
alter_speed = 100
game_active = True

class Obstacle(pygame.sprite.Sprite):
    def __init__(self, type = ''):
        # type é o nome do diretório de frames
        super().__init__()
        self.frames_list = []

        frames_path = f'graphics/{type}'
        if not path.exists(frames_path):
            frames_path = 'graphics/pigeon'
            print(f'Caminho não encontrado para {type}!')

        for archive in sorted(listdir(frames_path)):
            if archive.endswith('.png'):
                frame = pygame.image.load(path.join(frames_path, archive)).convert_alpha()
                self.frames_list.append(frame)

        self.index = 0
        self.frame = self.frames_list[self.index]
        self.limit_box = self.frame.get_rect()
        h_width = int(self.limit_box.width / 3)
        self.collision_box = pygame.Rect()
        self.x_speed = 5

    def movement(self):
        if score % alter_speed == 0:
            self.x_speed += 2
        self.limit_box.x -= self.x_speed
        self.collision_box.center = self.limit_box.center

    def animate(self):
        self.index = (self.index + 1) % len(self.frames_list)
        self.frame = self.frames_list[self.index]['frame']

    def update(self):
        if game_active:
            self.movement()
            self.animate()

pigeon = Obstacle('pigeon')
