export default function Contact() {
  return (
   <section className="min-h-screen flex items-center justify-center bg-gray-100 py-20">

  <form className="max-w-2xl w-full bg-white p-10 rounded-2xl shadow-lg flex flex-col gap-4">
    <h2 className="text-2xl font-bold text-center mb-4">
  Contact Me 📩
</h2>
    <label className="font-semibold">Your name</label>
    <input type="text" placeholder="Your name" className="p-3 border border-red-500 rounded-md border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-300 outline-none" />

    <label className="font-semibold">Your mail</label>
    <input type="email" placeholder="example@gmail.com" className="p-3 border rounded-md border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-300 outline-none" />

    <label className="font-semibold">Your number</label>
    <input type="number" placeholder="+216 ..." className="p-3 border rounded-md border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-300 outline-none" />

    <label className="font-semibold">Date</label>
    <input type="date" className="p-3 border rounded-md border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-300 outline-none" />

    <label className="font-semibold">Choose contact method</label>
    <select className="p-3 border rounded-md border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-300 outline-none">
      <option>Mail</option>
      <option>Instagram</option>
      <option>Facebook</option>
      <option>WhatsApp</option>
    </select>

    <div className="flex gap-6 mt-2">
      <label><input type="radio" name="gender" className="mr-1" />Female</label>
      <label><input type="radio" name="gender" className="mr-1" /> Male</label>
    </div>

    <label className="flex items-center gap-2 mt-2">
      <input type="checkbox" /> Confirm
    </label>

    <button type="submit" className="mt-4 bg-blue-600 text-white py-3 rounded-full font-bold hover:bg-blue-700 transition">
      Valider
    </button>

  </form>
</section>
  )
}