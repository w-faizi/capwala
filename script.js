import { ShoppingBag, Star, ArrowRight } from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="flex justify-between items-center px-8 py-6 border-b border-gray-100">
        <div className="flex items-center">
          <img
            src="https://ucarecdn.com/10581e34-73b7-493a-9330-c52e7520d598/-/format/auto/"
            alt="Capwala Logo"
            className="h-8 w-auto"
          />
        </div>
        <nav className="hidden md:flex space-x-8">
          <a
            href="#collection"
            className="text-gray-600 hover:text-black transition-colors"
          >
            Collection
          </a>
          <a
            href="#about"
            className="text-gray-600 hover:text-black transition-colors"
          >
            About
          </a>
          <a
            href="#contact"
            className="text-gray-600 hover:text-black transition-colors"
          >
            Contact
          </a>
        </nav>
        <button className="p-2 hover:bg-gray-50 rounded-full transition-colors">
          <ShoppingBag size={24} className="text-black" />
        </button>
      </header>

      {/* Hero Section */}
      <section className="px-8 py-20 md:py-32">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h1 className="text-5xl md:text-7xl font-light tracking-tight text-black mb-6">
                Premium
                <br />
                <span className="font-bold">Caps</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Crafted with precision. Designed for those who appreciate the
                finer details.
              </p>
              <button className="bg-black text-white px-8 py-4 hover:bg-gray-800 transition-colors flex items-center space-x-2 group">
                <span>Shop Collection</span>
                <ArrowRight
                  size={20}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gray-50 rounded-2xl flex items-center justify-center p-8">
                <div className="text-center">
                  <blockquote className="text-2xl md:text-3xl font-light text-gray-800 mb-6 leading-relaxed">
                    "Quality is not an act, it is a habit."
                  </blockquote>
                  <cite className="text-lg text-gray-600 font-medium">
                    — Aristotle
                  </cite>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="collection" className="px-8 py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light text-black mb-4">
              Featured Collection
            </h2>
            <p className="text-gray-600">
              Handpicked essentials for the modern individual
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group cursor-pointer">
              <div className="aspect-square bg-white rounded-xl mb-4 overflow-hidden group-hover:shadow-lg transition-shadow">
                <img
                  src="https://ucarecdn.com/6d65bf8e-f1b5-4bc7-8460-3d734185a1d2/-/format/auto/"
                  alt="Classic Black and NY White Cap Collection"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center">
                <h3 className="text-lg font-medium text-black mb-2">
                  Classic Collection
                </h3>
                <div className="flex justify-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-xl font-bold text-black">₹2,499</p>
              </div>
            </div>

            <div className="group cursor-pointer">
              <div className="aspect-square bg-white rounded-xl mb-4 overflow-hidden group-hover:shadow-lg transition-shadow">
                <img
                  src="https://ucarecdn.com/70752a09-2eee-457e-ba5f-157edf031f57/-/format/auto/"
                  alt="Red Premium Cap with NY White Cap"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center">
                <h3 className="text-lg font-medium text-black mb-2">
                  Premium Duo
                </h3>
                <div className="flex justify-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-xl font-bold text-black">₹2,999</p>
              </div>
            </div>

            <div className="group cursor-pointer">
              <div className="aspect-square bg-white rounded-xl mb-4 overflow-hidden group-hover:shadow-lg transition-shadow">
                <img
                  src="https://ucarecdn.com/014f17d1-0851-4b3d-9c29-fe5059a17fa7/-/format/auto/"
                  alt="G.O.A.T by Capwala Black Cap"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="text-center">
                <h3 className="text-lg font-medium text-black mb-2">
                  G.O.A.T Edition
                </h3>
                <div className="flex justify-center mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-xl font-bold text="black">₹3,499</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="px-8 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-light text-black mb-8">
            Crafted for Excellence
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed mb-12">
            Every Capwala cap is meticulously crafted using premium materials
            and time-honored techniques. We believe in quality over quantity,
            creating pieces that stand the test of time.
          </p>
          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center">
                <div className="w-8 h-8 bg-white rounded-full"></div>
              </div>
              <h3 className="text-lg font-medium text-black mb-2">
                Premium Materials
              </h3>
              <p className="text-gray-600">
                Only the finest fabrics and materials make it into our caps
              </p>
            </div>
            <div>
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center">
                <div className="w-8 h-8 bg-white rounded-full"></div>
              </div>
              <h3 className="text-lg font-medium text-black mb-2">
                Handcrafted
              </h3>
              <p className="text-gray-600">
                Each piece is carefully crafted by skilled artisans
              </p>
            </div>
            <div>
              <div className="w-16 h-16 bg-black rounded-full mx-auto mb-4 flex items-center justify-center">
                <div className="w-8 h-8 bg-white rounded-full"></div>
              </div>
              <h3 className="text-lg font-medium text-black mb-2">
                Timeless Design
              </h3>
              <p className="text-gray-600">
                Classic styles that never go out of fashion
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-black text-white px-8 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="text-3xl font-bold mb-4">CAPWALA</div>
              <p className="text-gray-400 mb-6">
                Premium caps for the discerning individual. Crafted with care,
                designed to last.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a
                    href="#collection"
                    className="hover:text-white transition-colors"
                  >
                    Collection
                  </a>
                </li>
                <li>
                  <a
                    href="#about"
                    className="hover:text-white transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="hover:text-white transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>hello@capwala.com</li>
                <li>+1 (555) 123-4567</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; 2025 Capwala. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
