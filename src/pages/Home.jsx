/*export default function Home() {
  return (
    <section className="text-center">
      <h2 className="text-4xl font-extrabold text-indigo-700">Welcome to Pentecostal Mana</h2>
      <p className="mt-4 text-lg text-gray-600">Experience God’s presence, grow in the Word, and build lasting community.</p>
      <img className="mx-auto mt-6 w-full max-w-4xl rounded-2xl shadow" src="https://source.unsplash.com/1200x600/?church,faith" alt="Church Hero" />
      <div className="mx-auto mt-8 grid max-w-4xl gap-6 md:grid-cols-3">
        {[
          {title:'Plan a Visit',desc:'Let us welcome you this Sunday.'},
          {title:'Watch Sermons',desc:'Catch up on the latest messages.'},
          {title:'Join a Ministry',desc:'Serve and grow with us.'},
        ].map((c) => (
          <div key={c.title} className="rounded-xl bg-white p-6 shadow hover:shadow-lg">
            <h3 className="text-lg font-bold">{c.title}</h3>
            <p className="mt-2 text-sm text-gray-600">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}*/

/*import Layout from "../components/Layout";

export default function Home() {
  return (
    <Layout>
      <h2 className="text-3xl font-bold text-primary mb-4">Welcome to Church Starter</h2>
      <p className="text-lg">
        This is a modern React + Tailwind template for your church website.
      </p>
    </Layout>
  );
}*/

/*export default function Home() {
  return (
    <div className="bg-light min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-serif text-primary mb-4">
        ¡Bienvenidos a la iglesia pentecostal mana! 🙏
      </h1>
      <p>Jesucristo es el camino la verdad y la vida,ven a recibir su toque de amor.</p>

      <br />  <br />
      <h1>Pastores:Romón JR Martínez y Yolanda Reyes</h1> <br />
      <h1>DOMINGO 2:30 PM</h1> <br />
      <p>MIERCOLES 7:00 pm </p>
      <h2>7165639141</h2>
      <p>Dirección: 735 CLEVELAND DR,CHEEKTOWAGA,NY 14225</p>
      <p className="text-dark text-lg mb-6">
        ¡Paz y bendiciones para ti!
      </p>
      <button className="bg-primary text-black px-6 py-3 rounded-lg shadow hover:bg-secondary transition">
        Entrar
      </button>
    </div>
  );
}*/

// import React from "react";
/*import { Link } from "react-router-dom";
export default function Home() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/assets/Pastores1.jpg')" }}
    >
      <Link to="/app/dashboard"></Link>
      {/* Overlay pou fè tèks la pi vizib */
      /*<div className="bg-black/50 w-full h-full flex flex-col items-center justify-center p-6">
        <h1 className="text-4xl font-serif text-white mb-4">
          ¡Bienvenidos a la iglesia pentecostal mana! 🙏
        </h1>
        <p className="text-white mb-6">
          Jesucristo es el camino la verdad y la vida, ven a recibir su toque de amor.
        </p>

        <h1 className="text-white font-bold">
          Pastores: Romón JR Martínez y Yolanda Reyes
        </h1>
        <h1 className="text-white mt-2">DOMINGO 2:30 PM</h1>
        <p className="text-white mt-1">MIERCOLES 7:00 PM</p>
        <h2 className="text-white mt-2">📞 7165639141</h2>
        <p className="text-white mt-2">
          📍 735 CLEVELAND DR, CHEEKTOWAGA, NY 14225
        </p>

        <p className="text-white text-lg mt-4 mb-6">¡Paz y bendiciones para ti!</p>

        <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg shadow hover:bg-yellow-500 transition">
          Entrar
        </button>
      </div>
    </div>
  );
}*/


/*import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/assets/Pastores1.jpg')" }}
    >
      {/* Overlay pou fè tèks la pi vizib *
      <div className="bg-black/50 w-full h-full flex flex-col items-center justify-center p-6">
        <h1 className="text-4xl font-serif text-white mb-4">
          ¡Bienvenidos a la iglesia pentecostal mana! 🙏
        </h1>
        <p className="text-white mb-6">
          Jesucristo es el camino la verdad y la vida, ven a recibir su toque de amor.
        </p>

        <h1 className="text-white font-bold">
          Pastores: Romón JR Martínez y Yolanda Reyes
        </h1>
        <h1 className="text-white mt-2">DOMINGO 2:30 PM</h1>
        <p className="text-white mt-1">MIERCOLES 7:00 PM</p>
        <h2 className="text-white mt-2">📞 7165639141</h2>
        <p className="text-white mt-2">
          📍 735 CLEVELAND DR, CHEEKTOWAGA, NY 14225
        </p>

        <p className="text-white text-lg mt-4 mb-6">¡Paz y bendiciones para ti!</p>

        {/* Bouton ki redirije ak Link *
        <Link to="/app/dashboard">
          <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg shadow hover:bg-yellow-500 transition">
            Entrar
          </button>
        </Link>
      </div>
    </div>
  );
}*/

import { Link } from "react-router-dom"
import { useTranslation } from "react-i18next"

export default function Home() {
  const { t } = useTranslation()

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center p-6 bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/assets/Pastores1.jpg')" }}
    >
      {/* Overlay pou fè tèks la pi vizib */}
      <div className="bg-black/50 w-full h-full flex flex-col items-center justify-center p-6">
        <h1 className="text-4xl font-serif text-white mb-4">
          {t("welcome")}
        </h1>
        <p className="text-white mb-6">
          {t("verse")}
        </p>

        <h1 className="text-white font-bold">{t("pastors")}</h1>
        <h1 className="text-white mt-2">{t("sunday")}</h1>
        <p className="text-white mt-1">{t("wednesday")}</p>
        <h2 className="text-white mt-2">{t("phone")}</h2>
        <p className="text-white mt-2">{t("address")}</p>

        <p className="text-white text-lg mt-4 mb-6">{t("blessing")}</p>

        {/* Bouton ki redirije ak Link */}
        <Link to="/app/dashboard">
          <button className="bg-yellow-400 text-black px-6 py-3 rounded-lg shadow hover:bg-yellow-500 transition">
            {t("enter")}
          </button>
        </Link>
      </div>
    </div>
  )
}


