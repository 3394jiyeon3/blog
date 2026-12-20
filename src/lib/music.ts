import fs from 'node:fs';
import path from 'node:path';
import { url } from '../site';

/**
 * 배경음악 목록.
 * public/music 폴더에 넣은 음악 파일(mp3, m4a, ogg, wav)을 파일 이름 순서로 재생한다.
 * 폴더가 비어 있으면 음악 버튼 자체가 나타나지 않는다.
 */
export function musicTracks(): string[] {
  try {
    return fs
      .readdirSync(path.join(process.cwd(), 'public', 'music'))
      .filter((name) => /\.(mp3|m4a|ogg|wav)$/i.test(name))
      .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
      .map((name) => url('/music/' + encodeURIComponent(name)));
  } catch {
    return [];
  }
}
