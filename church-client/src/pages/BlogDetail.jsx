/*import { useParams, Link } from 'react-router-dom'
export default function BlogDetail(){
  const { id } = useParams()
  return (
    <section className="prose max-w-none prose-indigo">
      <Link to="/blog" className="text-sm text-indigo-600 hover:underline">← Back to Blog</Link>
      <h2>Blog Post #{id}</h2>
      <p>This is a sample blog detail page. Replace with content fetched from your API.</p>
      <img className="rounded-xl shadow" src={`/assets/Bible.avif${id}`} alt="Blog" />
    </section>
  )
}*/

import { useParams, Link } from "react-router-dom"
import { useTranslation } from "react-i18next"

export default function BlogDetail() {
  const { id } = useParams()
  const { t } = useTranslation()

  return (
    <section className="prose max-w-none prose-indigo p-6">
      <Link
        to="/blog"
        className="text-sm text-indigo-600 hover:underline"
      >
        ← {t("back_to_blog")}
      </Link>

      <h2>{t("blog_post")} #{id}</h2>

      <p>{t("blog_detail_text")}</p>

      <img
        className="rounded-xl shadow mt-4"
        src={`/assets/Bible.avif`}
        alt={`Blog ${id}`}
      />
    </section>
  )
}
