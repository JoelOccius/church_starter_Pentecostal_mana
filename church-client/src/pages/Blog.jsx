/*import { Link } from 'react-router-dom'
export default function Blog() {
  const posts = [
    {id:1, title:'The Power of Prayer', excerpt:'How prayer shapes our daily walk.'},
    {id:2, title:'Walking in the Spirit', excerpt:'Living a Spirit-filled life.'},
    {id:3, title:'Faith Over Fear', excerpt:'Trusting God in uncertain times.'},
  ]
  return (
    <section>
      <h2 className="text-3xl font-bold text-indigo-700">Blog</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {posts.map(p => (
          <article key={p.id} className="rounded-xl bg-white p-6 shadow hover:shadow-lg">
            <h3 className="text-xl font-bold">{p.title}</h3>
            <p className="mt-2 text-gray-600">{p.excerpt}</p>
            <Link to={`/blog/${p.id}`} className="mt-4 inline-block text-indigo-600 hover:underline">Read more →</Link>
          </article>
        ))}
      </div>
    </section>
  )
}*/

import { useTranslation } from "react-i18next"

export default function Blog() {
  const { t } = useTranslation()

  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-100">
      <h2 className="text-3xl font-bold text-indigo-700 mb-4">{t("blog_title")}</h2>
      <p className="text-lg text-gray-700 leading-relaxed max-w-3xl text-center">
        {t("blog_text")}
      </p>
      <img
        className="mx-auto mt-6 w-full max-w-2xl rounded-xl shadow"
        src="/assets/Blog.jpg"
        alt="blog"
      />
    </section>
  )
}
