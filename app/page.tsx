'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { supabase, Banner, SpecialLink } from '@/lib/supabase';
import { ExternalLink, Loader as Loader2 } from 'lucide-react';

export default function HomePage() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [featuredLinks, setFeaturedLinks] = useState<SpecialLink[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      setLoading(true);
      setError(null);

      const [bannersResponse, linksResponse] = await Promise.all([
        supabase
          .from('banners')
          .select('*')
          .eq('is_active', true)
          .order('position', { ascending: true }),
        supabase
          .from('special_links')
          .select('*')
          .eq('is_active', true)
          .eq('is_featured', true)
          .limit(4)
      ]);

      if (bannersResponse.error) throw bannersResponse.error;
      if (linksResponse.error) throw linksResponse.error;

      setBanners(bannersResponse.data || []);
      setFeaturedLinks(linksResponse.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load content');
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-[#FF9900]" size={48} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <p className="text-red-600 mb-4">{error}</p>
        <button
          onClick={fetchData}
          className="bg-[#FF9900] text-white px-6 py-2 rounded-lg hover:bg-[#e88b00] transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-gradient-to-r from-[#232F3E] to-[#374151] text-white rounded-2xl p-8 mb-12">
        <h1 className="text-4xl font-bold mb-2">Welcome to Amazon Associates</h1>
        <p className="text-xl text-[#FF9900]">Discover amazing deals and products</p>
      </div>

      {banners.length > 0 && (
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-[#232F3E] mb-6">Featured Banners</h2>
          <div className="grid gap-6">
            {banners.map((banner) => (
              <a
                key={banner.id}
                href={banner.affiliate_link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="relative h-64 md:h-80">
                  <Image
                    src={banner.image_url}
                    alt={banner.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-white">{banner.title}</h3>
                    <ExternalLink className="text-white group-hover:scale-110 transition-transform" size={24} />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {featuredLinks.length > 0 && (
        <section className="mb-12">
          <h2 className="text-3xl font-bold text-[#232F3E] mb-6">Featured Products</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredLinks.map((link) => (
              <a
                key={link.id}
                href={link.affiliate_link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="relative h-48">
                  <Image
                    src={link.product_image}
                    alt={link.product_name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-[#232F3E] mb-1 line-clamp-2">
                    {link.product_name}
                  </h3>
                  <p className="text-sm text-gray-600 line-clamp-1">{link.title}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      {banners.length === 0 && featuredLinks.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No content available yet</p>
        </div>
      )}
    </div>
  );
}
