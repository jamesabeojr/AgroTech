

import Image from "next/image";
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";






// ─── PAGE ─────────────────────────────────────────────────────────────────────

export default function Home() {

  return (
    <div className="min-h-screen bg-[#f8f4f0]">

      {/* ── HEADER (your original, cleaned up) ──────────────────────────────── */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
        <div className="mx-auto px-6 py-4 sm:px-8 lg:px-10">
          <div className="flex items-center gap-6">

            {/* Logo — your original */}
            <Image
              src="/Images/Logo.png"
              alt="Logo"
              width={120}
              height={80}
              className="h-8 w-auto"
            />

            {/* Nav — your original links */}
            <nav className=" md:flex flex-1 justify-center gap-2">
              {[
                { href: "/",         label: "Home"     },
                { href: "/about",    label: "About"    },
                { href: "/products", label: "Products" },
                { href: "/contact",  label: "Contact"  },
              ].map(({ href, label }) => (
                <Link
                  key={label}
                  href={href}
                  className="text-gray-700 hover:text-[#e98b96] hover:underline px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  {label}
                </Link>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-3 ml-auto">

                <Link href="/login">
                  <button className="bg-[#faabb4] text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#f06a78] transition-colors">
                    Login
                  </button>
                </Link>
            </div>

          </div>
        </div>
      </header>

      {/* ── HERO — your image (/Images/4.jpg) + dark overlay + big text ──────── */}
      <section className="relative w-full h-[45vh] sm:h-[60vh] md:h-[82vh] overflow-hidden">

        {/* Your original image path kept exactly */}
        <Image
          src="/Images/4.jpg"
          alt="Hero Image"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />

        {/* Dark gradient so text is readable over any photo */}
        <div className="absolute inset-0 bg-linear-to-b from-black/65 via-black/15 to-transparent" />

        {/* Hero copy — TULOS-style big uppercase text */}
        <div className="absolute inset-0 flex flex-col justify-end px-8 sm:px-14 lg:px-20 pb-12 sm:pb-16">
          <div className="max-w-2xl">
            <p className="text-white/60 text-[10px] sm:text-xs uppercase tracking-[0.25em] font-semibold mb-3">
              New Arrival Only
            </p>
            <h1 className="text-white text-4xl sm:text-5xl lg:text-6xl font-black uppercase leading-tight tracking-tight mb-4 drop-shadow-xl">
              Beadify Luxury<br />Collection
            </h1>
            <p className="text-white/75 text-sm sm:text-base max-w-sm leading-relaxed mb-7">
              Discover our finest handcrafted jewelry &amp; accessories, designed for every occasion.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-3 bg-white text-neutral-900 text-sm font-bold uppercase tracking-wider px-8 py-3.5 rounded-full hover:bg-[#e98b96] hover:text-white transition-all duration-300 shadow-2xl"
            >
              Shop Now <FiArrowRight size={16} />
            </Link>
          </div>
        </div>

      
      </section>

      {/* ── NEW COLLECTION GRID ──────────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-5 lg:px-10 py-16 sm:py-24">

        {/* Header */}
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#e98b96] font-bold mb-3">
            Spring / Summer 2026
          </p>
          <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight mb-4">
            New Collection
          </h2>
          <p className="text-neutral-500 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
            Our latest collection, where classic and contemporary styles converge in perfect harmony.
          </p>
        </div>
        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { src: "/Images/1.jpg", alt: "Collection 1", label: "Earrings" },
            { src: "/Images/2.jpg", alt: "Collection 2", label: "Necklaces" },
            { src: "/Images/3.jpg", alt: "Collection 3", label: "Rings" },
            { src: "/Images/Bracelet.jpeg", alt: "Collection 4", label: "Bracelets" },
          ].map(({ src, alt, label }) => (
            <div key={alt} className="relative group overflow-hidden rounded-lg shadow-lg">
              <Image
                src={src}
                alt={alt}
                width={400}
                height={400}
                className="object-cover object-center w-full h-full group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <p className="text-white text-sm font-bold uppercase tracking-wider">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/products"
            className="inline-flex items-center gap-3 bg-[#e98b96] text-white text-sm font-bold uppercase tracking-wider px-6 py-3 rounded-full hover:bg-[#f06a78] transition-all duration-300 shadow-lg"
          >
            View All Products <FiArrowRight size={16} />
          </Link>
        </div>
      </section>
      
      {/* ── FOOTER (simple, clean) ─────────────────────────────────────────────── */  }
      <footer className="bg-white border-t border-gray-200 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-5 lg:px-10 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Beadify. All rights reserved.
        </div>
      </footer> 
    </div>
  );
}