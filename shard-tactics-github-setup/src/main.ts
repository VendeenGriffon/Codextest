import Phaser from 'phaser';

class GameScene extends Phaser.Scene {
  private fpsText!: Phaser.GameObjects.Text;

  constructor() {
    super('GameScene');
  }

  preload() {}

  create() {
    this.fpsText = this.add.text(10, 10, 'FPS: 0', { color: '#00ff00' });
  }

  update() {
    this.fpsText.setText('FPS: ' + Math.floor(this.game.loop.actualFps));
  }
}

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  backgroundColor: '#000',
  scene: [GameScene],
};

new Phaser.Game(config);
