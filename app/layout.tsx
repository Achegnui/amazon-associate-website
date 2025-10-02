import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Script from 'next/script';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'Amazon Associates - Discover Amazing Deals',
  description: 'Browse and discover products through Amazon affiliate links',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className={`${inter.className} antialiased bg-gray-50`}
      >
        <Script id="remove-cz-shortcut-listen" strategy="beforeInteractive">
          {`(function(){
            function removeCZ(){
              try{
                var b = document.body;
                if(b && b.hasAttribute && b.hasAttribute('cz-shortcut-listen')){
                  console.info('[site-fix] removed cz-shortcut-listen from <body>');
                  b.removeAttribute('cz-shortcut-listen');
                }
                var els = document.querySelectorAll('[cz-shortcut-listen]');
                for(var i=0;i<els.length;i++) els[i].removeAttribute && els[i].removeAttribute('cz-shortcut-listen');
              }catch(e){console.error('[site-fix] removeCZ error', e)}
            }
            removeCZ();
            try{
              var mo = new MutationObserver(function(muts){
                for(var mi=0;mi<muts.length;mi++){
                  var m = muts[mi];
                  if(m.type==='attributes' && m.attributeName==='cz-shortcut-listen'){
                    try{ m.target.removeAttribute && m.target.removeAttribute('cz-shortcut-listen'); }catch(e){}
                  }
                  if(m.addedNodes && m.addedNodes.length){
                    for(var ai=0;ai<m.addedNodes.length;ai++){
                      var node = m.addedNodes[ai];
                      if(node && node.nodeType===1){
                        try{ if(node.hasAttribute && node.hasAttribute('cz-shortcut-listen')) node.removeAttribute('cz-shortcut-listen'); }catch(e){}
                        try{ var inner = node.querySelectorAll && node.querySelectorAll('[cz-shortcut-listen]'); if(inner) for(var ii=0;ii<inner.length;ii++) inner[ii].removeAttribute && inner[ii].removeAttribute('cz-shortcut-listen'); }catch(e){}
                      }
                    }
                  }
                }
              });
              mo.observe(document.documentElement||document, { attributes: true, subtree: true, childList: true, attributeFilter: ['cz-shortcut-listen'] });
            }catch(e){}
            // fallback
            setInterval(removeCZ, 2000);
          })();`}
        </Script>
        <Header />
        <main className="min-h-screen">{children}</main>
        <footer className="bg-[#232F3E] text-white py-8 mt-12">
          <div className="container mx-auto px-4 text-center">
            <p className="text-gray-400">Made with Amazon Associates</p>
            <p className="text-gray-500 text-sm mt-2">Version 1.0.0</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
