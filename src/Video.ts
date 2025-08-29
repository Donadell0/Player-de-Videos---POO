import { Playable, Describable } from "./interfaces";

export class Video implements Playable, Describable {
  private currentTime: number = 0;

  constructor(
    private id: string,
    private title: string,
    private duration: number,
    private author: string,
    private views: number
  ) {}

  play(): void {
    console.log(`▶️ Tocando vídeo: ${this.title}`);
  }

  pause(): void {
    console.log(`⏸️ Pausado: ${this.title}`);
  }

  stop(): void {
    this.currentTime = 0;
    console.log(`⏹️ Parado: ${this.title}`);
  }

  info(): string {
    return `🎬 ${this.title} (${this.duration}s) - ${this.author}, ${this.views} views`;
  }

  getId(): string {
    return this.id;
  }

  getTitle(): string {
    return this.title;
  }
}