import { Playlist } from "./Playlist";
import { Video } from "./Video";

export class Player {
  private state: "stopped" | "playing" | "paused" = "stopped";
  private loop: boolean = false;
  private shuffle: boolean = false;
  private shuffleOrder: number[] = [];
  private shuffleIndex: number = 0;
  private history: string[] = [];

  constructor(private playlist: Playlist) {}

  play(): void {
    const current = this.playlist.getCurrent();
    if (current) {
      this.state = "playing";
      current.play();
      this.history.push(current.getTitle());
    }
  }

  pause(): void {
    const current = this.playlist.getCurrent();
    if (current && this.state === "playing") {
      this.state = "paused";
      current.pause();
    }
  }

  stop(): void {
    const current = this.playlist.getCurrent();
    if (current) {
      this.state = "stopped";
      current.stop();
    }
  }

  next(): void {
    let nextVideo: Video | null = null;

    if (this.shuffle) {
      if (this.shuffleIndex < this.shuffleOrder.length - 1) {
        this.shuffleIndex++;
        nextVideo = this.playlist.getAll()[this.shuffleOrder[this.shuffleIndex]];
      } else if (this.loop) {
        this.shuffleIndex = 0;
        nextVideo = this.playlist.getAll()[this.shuffleOrder[this.shuffleIndex]];
      }
    } else {
      nextVideo = this.playlist.next();
      if (!nextVideo && this.loop) {
        this.playlist.reset();
        nextVideo = this.playlist.getCurrent();
      }
    }

    if (nextVideo) {
      nextVideo.play();
      this.history.push(nextVideo.getTitle());
    }
  }

  previous(): void {
    const prevVideo = this.playlist.previous();
    if (prevVideo) {
      prevVideo.play();
      this.history.push(prevVideo.getTitle());
    }
  }

  setLoop(on: boolean): void {
    this.loop = on;
  }

  setShuffle(on: boolean): void {
    this.shuffle = on;
    if (on) {
      const videos = this.playlist.getAll();
      this.shuffleOrder = videos.map((_, i) => i).sort(() => Math.random() - 0.5);
      this.shuffleIndex = 0;
    }
  }

  getHistory(): string[] {
    return [...this.history];
  }
}
