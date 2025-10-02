'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { supabase, Widget, SpecialLink } from '@/lib/supabase';
import { Package, ExternalLink, Loader as Loader2 } from 'lucide-react';

export default function BrowsePage() {
  const [widgets, setWidgets] = useState<Widget[]>([]);
  const [specialLinks, setSpecialLinks] = useState<SpecialLink[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [categories, setCategories] = useState<string[]>(['All']);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      setLoading(true);
      setError(null);

      const [widgetsResponse, linksResponse] = await Promise.all([
        supabase
          .from('widgets')
          .select('*')
          .eq('is_active', true)
          .order('position', { ascending: true }),
        supabase.from('special_links').select('*').eq('is_active', true),
      ]);

      if (widgetsResponse.error) throw widgetsResponse.error;
      if (linksResponse.error) throw linksResponse.error;

      setWidgets(widgetsResponse.data || []);
      setSpecialLinks(linksResponse.data || []);

      const uniqueCategories = [
        'All',
        ...new Set(
          (linksResponse.data || [])
            .map((link) => link.category)
            .filter(Boolean)
        ),
      ];
      setCategories(uniqueCategories);
    } catch (err) {
      // Friendly handling for network/DNS issues (supabase host not resolving)
      const msg = err instanceof Error ? err.message : String(err);
      if (
        process.env.NODE_ENV === 'development' &&
        /(Could not resolve host|ENOTFOUND|ERR_NAME_NOT_RESOLVED|getaddrinfo|network|dns)/i.test(
          msg
        )
      ) {
        setError(
          'Supabase host appears to be unreachable (DNS lookup failed). Check NEXT_PUBLIC_SUPABASE_URL in .env.local'
        );
        // Provide a small mock fallback so the dev UI remains usable
        setWidgets([
          {
            id: 'mock-1',
            title: 'Sample Widget',
            widget_code: '<div style="padding:12px">Sample widget HTML</div>',
            widget_type: 'html',
            position: 1,
            is_active: true,
            created_at: new Date().toISOString(),
          },
        ] as unknown as Widget[]);
        setSpecialLinks([
          {
            id: 'mock-1',
            title: 'Sample Link',
            product_name: 'Sample Product',
            product_image: '/_next/static/media/placeholder.woff2',
            affiliate_link: '#',
            category: 'Sample',
            is_featured: false,
            is_active: true,
            created_at: new Date().toISOString(),
          },
        ] as unknown as SpecialLink[]);
      } else {
        setError(msg || 'Failed to load content');
      }
    } finally {
      setLoading(false);
    }
  }

  const filteredLinks =
    selectedCategory === 'All'
      ? specialLinks
      : specialLinks.filter((link) => link.category === selectedCategory);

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
      <div className="flex items-center space-x-3 mb-8">
        <Package className="text-[#FF9900]" size={36} />
        <h1 className="text-4xl font-bold text-[#232F3E]">Browse Products</h1>
      </div>

      {categories.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-[#FF9900] text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      )}

      {widgets.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#232F3E] mb-6">
            Amazon Widgets
          </h2>
          {widgets.map((widget) => (
            <div
              key={widget.id}
              className="bg-white rounded-xl p-6 shadow-md mb-6"
            >
              <h3 className="text-lg font-semibold text-[#232F3E] mb-4">
                {widget.title}
              </h3>
              <div
                className="widget-container"
                dangerouslySetInnerHTML={{ __html: widget.widget_code }}
              />
            </div>
          ))}
        </section>
      )}

      {filteredLinks.length > 0 && (
        <section className="mb-12">
          <h2 className="text-2xl font-bold text-[#232F3E] mb-6">
            Special Links
          </h2>
          <div className="grid gap-4">
            {filteredLinks.map((link) => (
              <a
                key={link.id}
                href={link.affiliate_link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-xl p-4 shadow-md hover:shadow-xl transition-shadow flex items-center space-x-4"
              >
                <div className="relative w-24 h-24 flex-shrink-0">
                  <Image
                    src={link.product_image}
                    alt={link.product_name}
                    fill
                    className="object-cover rounded-lg group-hover:scale-105 transition-transform"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-[#232F3E] mb-1 line-clamp-1">
                    {link.title}
                  </h3>
                  <p className="text-gray-600 mb-2 line-clamp-2">
                    {link.product_name}
                  </p>
                  {link.category && (
                    <span className="inline-block bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full">
                      {link.category}
                    </span>
                  )}
                </div>
                <ExternalLink
                  className="text-[#FF9900] flex-shrink-0"
                  size={24}
                />
              </a>
            ))}
          </div>
        </section>
      )}

      {widgets.length === 0 && filteredLinks.length === 0 && (
        <div className="text-center py-12">
          <Package className="mx-auto text-gray-300 mb-4" size={64} />
          <p className="text-gray-500 text-lg">No products available</p>
        </div>
      )}
    </div>
  );
}
