/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EmotionType } from "../types";

export function translateEmotion(e: EmotionType | string): string {
  const map: Record<string, string> = {
    'joy': '快乐',
    'sadness': '悲伤',
    'anger': '愤怒',
    'anxiety': '焦虑',
    'burnout': '倦怠',
    'low-self-esteem': '自卑',
    'neutral': '平静',
    '抑郁': '抑郁' // Just in case
  };
  return map[e as string] || e;
}
