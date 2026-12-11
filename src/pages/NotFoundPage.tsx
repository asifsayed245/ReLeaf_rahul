import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <>
      <Helmet>
        <title>Page not found | Releaf — Rahul Seth</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <section className="bg-forest text-white py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="eyebrow text-sage/60 mb-4">404</p>
          <h1 className="text-white mb-6">
            This page has <em className="font-display italic text-sage">moved on.</em>
          </h1>
          <p className="text-lg text-white/60 font-light max-w-2xl leading-relaxed mb-8">
            The page you were looking for doesn't exist anymore. Here are some places to start instead.
          </p>
          <div className="flex flex-wrap gap-6">
            <Link to="/" className="inline-flex items-center gap-2 font-semibold text-sage hover:text-white transition-colors duration-200">
              Home <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/how-i-help" className="inline-flex items-center gap-2 font-semibold text-sage hover:text-white transition-colors duration-200">
              How I help <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/blog" className="inline-flex items-center gap-2 font-semibold text-sage hover:text-white transition-colors duration-200">
              Blog <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/book" className="inline-flex items-center gap-2 font-semibold text-sage hover:text-white transition-colors duration-200">
              Book a free consultation <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
