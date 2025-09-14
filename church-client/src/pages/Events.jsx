/*export default function Events() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-indigo-700">Events</h2>
      <div className="mt-4 text-gray-700 leading-relaxed">Discover upcoming gatherings, conferences, and special services. Mark your calendar and invite a friend!</div>
      <img className="mx-auto mt-6 w-full max-w-3xl rounded-2xl shadow" src="https://source.unsplash.com/1200x600/?church,event" alt="Events" />
    </section>
  )
}*/

import { useTranslation } from "react-i18next"

export default function Events() {
  const { t } = useTranslation()

  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-50">
      <h2 className="text-3xl font-bold text-indigo-700 mb-4">{t("events_title")}</h2>
      <p className="text-lg text-gray-700 leading-relaxed max-w-3xl text-center">
        {t("events_text")}
      </p>
      <img
        className="mx-auto mt-6 w-full max-w-2xl rounded-xl shadow"
        src="/assets/Events.jpg"
        alt="events"
      />
    </section>
  )
}
