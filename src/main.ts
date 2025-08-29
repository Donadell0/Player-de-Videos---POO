import { Video } from "./Video";
import { AdVideo } from "./AdVideo";
import { LiveStream } from "./LiveStream";
import { Playlist } from "./Playlist";
import { Player } from "./Player";

const v1 = new Video("1", "Tutorial TypeScript", 300, "Gustavo", 1000);
const v2 = new Video("2", "Programação POO", 400, "Maria", 500);
const ad1 = new AdVideo("3", "Anúncio Nike", 30, "Nike", 0, "Nike", 5);
const live = new LiveStream("4", "Live Coding", "Carlos", 120);

const playlist = new Playlist();
playlist.add(ad1);
playlist.add(v1);
playlist.add(v2);
playlist.add(live);

const player = new Player(playlist);

console.log("▶️ Iniciando player...");
player.play();

console.log("\n⏭️ Próximo vídeo:");
player.next();

console.log("\n⏭️ Próximo vídeo (shuffle ligado):");
player.setShuffle(true);
player.next();

console.log("\n🔁 Ativando loop e navegando:");
player.setLoop(true);
player.next();
player.next();
player.next();

console.log("\n📜 Histórico:");
console.log(player.getHistory());
