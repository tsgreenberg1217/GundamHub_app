import { useQuery } from '@apollo/client/react';
import { gql } from '@apollo/client/core';
import type { Card, CardFilter } from '../types/card';

const CARDS_QUERY = gql`
  query Cards {
    cards(filter: null) {
      id
      code
      rarity
      name
      effect
      level
      cost
      color
      cardType
      zone
      trait
      link
      ap
      hp
      sourceTitle
      getIt
      imageSmall
      imageLarge
    }
  }
`;

function filterCards(cards: Card[], activeFilter: CardFilter): Card[] {
  if (activeFilter === 'All') {
    return cards;
  }
  if (activeFilter === 'Legendary' || activeFilter === 'Rare') {
    return cards.filter(c => c.rarity === activeFilter);
  }
  return cards.filter(c => c.color === activeFilter);
}

export function useCards(activeFilter: CardFilter) {
  const { data, loading, error, refetch } = useQuery<{ cards: Card[] }>(
    CARDS_QUERY,
  );

  const cards = data?.cards ? filterCards(data.cards, activeFilter) : [];

  return { cards, loading, error, refetch };
}
