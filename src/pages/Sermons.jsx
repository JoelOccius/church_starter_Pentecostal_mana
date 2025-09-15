/*export default function Sermons() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-indigo-700">Sermons</h2>
      <div className="mt-4 text-gray-700 leading-relaxed">Browse recent sermons and be encouraged by God’s Word.</div>
      <img className="mx-auto mt-6 w-full max-w-3xl rounded-2xl shadow" src="https://source.unsplash.com/1200x600/?sermon,preaching" alt="Sermons" />
    </section>
  )
}*/

/*port { useTranslation } from "react-i18next"

export default function Sermons() {
  const { t } = useTranslation()

  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-100">
      <h2 className="text-3xl font-bold text-indigo-700 mb-4">{t("sermons_title")}</h2>
      <p className="text-lg text-gray-700 leading-relaxed max-w-3xl text-center">
        {t("sermons_text")}
      </p>
      <img
        className="mx-auto mt-6 w-full max-w-2xl rounded-xl shadow"
        src="/assets/Sermon.jpg"
        alt="sermons"
      />
    </section>
  )
}*/

import { useTranslation } from "react-i18next"

export default function Sermons() {
  const { t } = useTranslation()

  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-100">
      <h2 className="text-3xl font-bold text-indigo-700 mb-4">
        {t("sermons")}
      </h2>
      <p className="text-lg text-gray-700 leading-relaxed max-w-3xl text-center">
        {t("sermons_text")}
      </p>
      <img
        className="mx-auto mt-6 w-full max-w-2xl rounded-xl shadow"
        src="/assets/Sermon.jpg"
        alt={t("sermons")}
      />
    </section>
  )
}

