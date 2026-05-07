export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">

      <section className="bg-gradient-to-r from-blue-600 to-cyan-500 p-10 text-center">
        <h1 className="text-5xl font-bold">FixFast Mobile</h1>
        <p className="mt-3 text-xl">Fast • Repair • Home Visit Service</p>
        <button className="mt-6 bg-white text-black px-6 py-3 rounded-xl">
          Book Now
        </button>
      </section>

      <section className="p-10 grid md:grid-cols-4 gap-6">
        <div className="bg-zinc-900 p-6 rounded-xl">Screen Repair</div>
        <div className="bg-zinc-900 p-6 rounded-xl">Battery Replace</div>
        <div className="bg-zinc-900 p-6 rounded-xl">Charging Fix</div>
        <div className="bg-zinc-900 p-6 rounded-xl">Home Visit</div>
      </section>

      <section className="p-10 text-center">
        <h2 className="text-2xl mb-4">Contact</h2>
        <p>WhatsApp: 07459089924</p>
      </section>

      <footer className="text-center p-6 text-gray-500">
        © 2026 FixFast Mobile
      </footer>

    </div>
  );
}
