import { getTranslations } from "next-intl/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Coffee, Star, ShoppingCart } from "lucide-react"

const products = [
  {
    id: 1,
    name: "Ethiopian Yirgacheffe",
    origin: "Etiopia",
    price: 24.99,
    rating: 5,
    description: "Aromatic with floral notes and bright acidity"
  },
  {
    id: 2,
    name: "Colombian Supremo",
    origin: "Columbia",
    price: 19.99,
    rating: 4,
    description: "Rich, full-bodied with caramel sweetness. Perfect for espresso"
  },
  {
    id: 3,
    name: "Brazilian Santos",
    origin: "Brazilia",
    price: 16.99,
    rating: 4,
    description: "Smooth, nutty flavor with low acidity"
  },
  {
    id: 4,
    name: "Guatemalan Antigua",
    origin: "Guatemala",
    price: 22.99,
    rating: 5,
    description: "Complex with spicy, chocolatey notes"
  },
  {
    id: 5,
    name: "Sumatra Mandheling",
    origin: "Indonezia",
    price: 21.99,
    rating: 4,
    description: "Earthy, full-bodied with herbal hints"
  },
  {
    id: 6,
    name: "Costa Rica Tarrazu",
    origin: "Costa Rica",
    price: 23.99,
    rating: 5,
    description: "Bright, clean with honey sweetness"
  }
]

export default async function Home() {
  const t = await getTranslations("hero")
  const pt = await getTranslations("products")

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-amber-50 to-orange-50 dark:from-gray-900 dark:to-gray-800">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 px-4 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-amber-600/10 to-orange-600/10 dark:from-amber-900/20 dark:to-orange-900/20" />
          <div className="container mx-auto relative">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-5xl md:text-6xl font-bold text-amber-900 dark:text-amber-100 mb-6">
                  {t("title")}
                </h1>
                <p className="text-xl text-amber-700 dark:text-amber-300 mb-8 max-w-2xl">
                  {t("subtitle")}
                </p>
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full font-semibold transition-colors shadow-lg hover:shadow-xl"
                >
                  <Coffee className="h-5 w-5" />
                  {t("cta")}
                </a>
              </div>
              <div className="flex-1 flex justify-center">
                <div className="relative">
                  <div className="w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center shadow-2xl">
                    <Coffee className="h-32 w-32 md:h-40 md:w-40 text-white" />
                  </div>
                  <div className="absolute -top-4 -right-4 w-20 h-20 bg-amber-300 dark:bg-amber-700 rounded-full opacity-50 animate-pulse" />
                  <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-orange-300 dark:bg-orange-700 rounded-full opacity-50 animate-pulse" style={{ animationDelay: "1s" }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="products" className="py-20 px-4">
          <div className="container mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-amber-900 dark:text-amber-100 mb-4">
                {pt("title")}
              </h2>
              <p className="text-lg text-amber-700 dark:text-amber-300">
                {pt("subtitle")}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
                >
                  <div className="h-48 bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-900/30 dark:to-orange-900/30 flex items-center justify-center">
                    <Coffee className="h-20 w-20 text-amber-600 dark:text-amber-400 group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < product.rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-gray-300 dark:text-gray-600"
                          }`}
                        />
                      ))}
                    </div>
                    <h3 className="text-xl font-bold text-amber-900 dark:text-amber-100 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-amber-700 dark:text-amber-300 mb-4 text-sm">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-amber-600 dark:text-amber-400">
                          {pt("origin")}
                        </p>
                        <p className="font-semibold text-amber-900 dark:text-amber-100">
                          {product.origin}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-amber-600 dark:text-amber-400">
                          {pt("price")}
                        </p>
                        <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                          ${product.price}
                        </p>
                      </div>
                    </div>
                    <button className="mt-4 w-full bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2">
                      <ShoppingCart className="h-5 w-5" />
                      {pt("addToCart")}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
