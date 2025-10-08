import { useEffect } from 'react';
import { useSettings } from '@/lib/hooks/useSettings';

export default function DynamicFavicon() {
  const { data: settings } = useSettings();

  useEffect(() => {
    const favicon = settings?.favicon_url;
    if (favicon) {
      let link: HTMLLinkElement | null = document.querySelector("link[rel~='icon']");
      
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }
      
      link.href = favicon;
    }
  }, [settings?.favicon_url]);

  return null;
}
