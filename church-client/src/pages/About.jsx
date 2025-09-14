/*export default function About() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-indigo-700">About</h2>
      <div className="mt-4 text-gray-700 leading-relaxed">We are a Pentecostal church passionate about worship, prayer, and the Great Commission.</div>
      <img className="mx-auto mt-6 w-full max-w-3xl rounded-2xl shadow" src="https://source.unsplash.com/1200x600/?congregation" alt="About" />
    </section>
  )
}*/

/*import Layout from "../components/Layout";

export default function About() {
  return (
    <Layout>
      <h2 className="text-3xl font-bold text-primary mb-4">About Us</h2>
      <p className="text-lg text-gray-700">
        This is the About page. Add content here about your church history, vision, and mission.
      </p>
    </Layout>
  );
}*/

/*export default function About() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-indigo-700">About</h2>
      <div className="mt-4 text-gray-700 leading-relaxed">
        We are a Pentecostal church passionate about worship, prayer, and the Great Commission.
      </div>
      <img
        className="mx-auto mt-6 w-full max-w-3xl rounded-2xl shadow"
        src="/assets/Legliz.jpg"
        alt="About"
      />
    </section>
  )
}*/

/*import { useTranslation } from "react-i18next"

export default function About() {
  const { t } = useTranslation()

  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-100">
      <h2 className="text-3xl font-bold text-indigo-700 mb-4">{t("About")}</h2>
      <p className="text-lg text-gray-700 leading-relaxed max-w-3xl text-center">
        {t("We are a Pentecostal church passionate about worship, prayer, and the Great Commission.")}
      </p>
      <img
        className="mx-auto mt-6 w-full max-w-2xl rounded-xl shadow"
        src="/assets/Legliz.jpg"
        alt="about"
      />
    </section>
  )
}*/

import { useTranslation } from "react-i18next"

export default function About() {
  const { t } = useTranslation()

  return (
    <section className="min-h-screen flex flex-col items-center justify-center p-8 bg-gray-100">
      <h2 className="text-3xl font-bold text-indigo-700 mb-4">{t("about_title")}</h2>
      <p className="text-lg text-gray-700 leading-relaxed max-w-3xl text-center">
        {t("about_text")}
      </p>
      <img
        className="mx-auto mt-6 w-full max-w-2xl rounded-xl shadow"
        src="/assets/Legliz.jpg"
        alt="about"
      />
    </section>
  )
}



