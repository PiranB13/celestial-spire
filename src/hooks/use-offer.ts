import { useEffect, useState } from 'react';
import { offer } from '@/config/site';

/**
 * True while the seasonal offer is running. Starts true so the prerendered
 * HTML and the first client render match; flips after hydration if expired.
 */
export function useOfferLive() {
  const [live, setLive] = useState(true);
  useEffect(() => {
    setLive(Date.now() < new Date(offer.endsISO).getTime());
  }, []);
  return live;
}
