import Image from "next/image";
import Link from "next/link";
import { articles as allArticles } from "@/app/blog/_assets/content";

const BlogSection = () => {
  // Get the 3 most recent articles
  const articles = allArticles
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
    .slice(0, 3);

  return (
    <section id="blog" className="py-24 px-6 max-w-6xl mx-auto bg-white">
      <div className="flex justify-between items-center mb-12">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Latest GMB Insights
        </h2>
        <Link
          href="/blog"
          className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
        >
          View all articles{" "}
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {articles.map((article, index) => (
          <Link href={`/blog/${article.slug}`} key={article.slug}>
            <article className="group cursor-pointer">
              <div className="aspect-video bg-slate-100 rounded-xl mb-4 overflow-hidden relative">
                <Image
                  src={article.image.src}
                  alt={article.image.alt}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-slate-900">
                  {article.categories[0].titleShort}
                </div>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                {article.title}
              </h3>
              <p className="text-slate-500 text-sm line-clamp-2">
                {article.description}
              </p>
            </article>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default BlogSection;
