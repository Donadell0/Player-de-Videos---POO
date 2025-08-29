import { Video } from "./Video";

export class AdVideo extends Video {
  constructor(
    id: string,
    title: string,
    duration: number,
    author: string,
    views: number,
    private advertiser: string,
    private skippableAfterSeconds: number
  ) {
    super(id, title, duration, author, views);
  }

  play(): void {
    console.log(`📢 Anúncio de ${this.advertiser} (skippable após ${this.skippableAfterSeconds}s)`);
  }
}