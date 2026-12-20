import fs from 'node:fs';
import path from 'node:path';
import { url } from '../site';

export interface Track {
  /** 음악 파일 주소 */
  src: string;
  /** 플레이어에 보이는 곡 제목 (파일 이름에서 만든다) */
  title: string;
}

/**
 * 배경음악 목록.
 * public/music 폴더에 넣은 음악 파일(mp3, m4a, ogg, wav)을 파일 이름 순서로 재생한다.
 * 곡 제목은 파일 이름 그대로 쓴다. 순서를 정하려고 앞에 붙인 번호("01 ", "02-")는 제목에서 뺀다.
 *   예) "03 chopin - nocturne op.9 no.2.mp3" → "chopin - nocturne op.9 no.2"
 * 폴더가 비어 있으면 플레이어 자체가 나타나지 않는다.
 */
export function musicTracks(): Track[] {
  try {
    return fs
      .readdirSync(path.join(process.cwd(), 'public', 'music'))
      .filter((name) => /\.(mp3|m4a|ogg|wav)$/i.test(name))
      .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
      .map((name) => ({
        src: url('/music/' + encodeURIComponent(name)),
        title: name
          .replace(/\.[^.]+$/, '')
          .replace(/^\d+[\s._-]+/, '')
          .replace(/_/g, ' ')
          .trim(),
      }));
  } catch {
    return [];
  }
}
