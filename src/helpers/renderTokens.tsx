import React from 'react';
import RoadSign from '../components/RoadSign/RoadSign';
import RoadMarking from '../components/RoadMarking/RoadMarking';

/**
 * Разворачивает вставки [[3.24]] (знак) и [[m:1.17]] (разметка) в компоненты,
 * которые используются в тексте Правил.
 */
export const renderTokens = (text: string) =>
  text.split(/(\[\[[^\]]+\]\])/).map((part, i) => {
    const match = part.match(/^\[\[(m:)?([^\]]+)\]\]$/);
    if (!match) return part;

    const [, isMarking, num] = match;
    return isMarking ? <RoadMarking key={i} n={num} /> : <RoadSign key={i} n={num} />;
  });
