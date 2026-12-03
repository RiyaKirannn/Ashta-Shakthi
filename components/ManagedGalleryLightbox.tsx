"use client";

import { useEffect, useState } from 'react';
import GalleryLightbox from '@/components/GalleryLightbox';
import { GalleryItem } from '@/lib/types';

interface ManagedGalleryLightboxProps {
  initialItems: GalleryItem[];
  limit?: number;
}

export default function ManagedGalleryLightbox({ initialItems, limit }: ManagedGalleryLightboxProps) {
  const [items, setItems] = useState(initialItems);

  useEffect(() => {
    fetch('/api/gallery', { cache: 'no-store' }).then(r => r.json()).then(result => {
      const managedItems = result.data || initialItems;
      setItems(limit ? managedItems.slice(0, limit) : managedItems);
    }).catch(() => setItems(limit ? initialItems.slice(0, limit) : initialItems));
  }, [limit, initialItems]);

  return <GalleryLightbox items={items} initialCategory="All" />;
}
