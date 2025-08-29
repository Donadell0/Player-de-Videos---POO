import { Video } from "./Video";

export class LiveStream extends Video {
  private isLive: boolean = true;

  constructor(
    id: string,
    title: string,
    author: string,
    private concurrentViewers: number
  ) {
    super(id, title, 0, author, 0); // duração 0 (tempo indefinido)
  }

  play(): void {
    console.log(`🔴 Ao vivo: ${this.getTitle()} (${this.concurrentViewers} assistindo agora)`);
  }

  info(): string {
    return `🔴 Live: ${this.getTitle()} - ${this.concurrentViewers} espectadores simultâneos`;
  }
}