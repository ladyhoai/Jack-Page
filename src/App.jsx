
// App.jsx
import React from "react";
import "./App.css";

const services = [
  "Electrical & Air-cond works for Domestic - Commercial",
  "Granny Flat - Electrical - Extension - Concrete",
  "Partitions - Painting - Renovation - Shop Signage",
  "Water proof - Bathrooms - Kitchen sinks",
  "Plumbing - Hot water Tank - Gas Replace",
  "Built-in wardrobe - Shower Screen",
];

function App() {
  return (
    <div className="font-sans bg-gray-100 text-gray-800 min-h-screen flex flex-col">
      <header className="bg-gradient-to-r from-red-500 to-orange-400 p-6 text-white text-center">
      <div className="flex justify-center items-center mb-2">
        <img src="/logo.png" alt="Jack Logo" className="h-30 w-auto"/>
      </div>
        <h1 className="text-4xl font-bold">JACK</h1>
        <p className="text-lg">Electrical Services & Handyman</p>
        <p className="text-sm">Lic No. 175878C</p>
        <p className="mt-2 font-semibold">All works satisfaction guaranteed</p>
      </header>

      <section className="p-6 bg-white shadow-md rounded-lg mx-4 my-6">
        <h2 className="text-2xl font-bold mb-4 text-center">Our Services</h2>
        <ul className="list-disc list-inside space-y-2 text-center">
          {services.map((service, index) => (
            <li key={index}>{service}</li>
          ))}
        </ul>
      </section>

      <section className="p-6 mx-4">
        <h2 className="text-2xl font-bold mb-4 text-center">Please Check Out My Finished Projects For My Clients</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[...Array(16)].map((_, i) => (
            <div
              key={i}
              className="bg-white shadow-md rounded overflow-hidden"
            >
              <img
                src={`/image/work${i + 1}.jpeg`}
                alt={`Project ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="p-6 bg-white shadow-md rounded-lg mx-4 my-6 text-center">
        <h2 className="text-2xl font-bold mb-4">Contact</h2>
        <p className="text-lg font-semibold text-red-600">Phone: 0422 467 640</p>
        <p className="text-lg font-semibold text-red-600">Email: J48handy@gmail.com</p>
      </section>

      <footer className="text-center text-sm text-gray-500 py-4">
        &copy; {new Date().getFullYear()} Jack Electrical Services & Handyman
      </footer>
    </div>
  );
}


export default App
