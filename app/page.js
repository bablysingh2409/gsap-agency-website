import ContactForm from "@/components/contactForm";
import Hero from "@/components/hero";
import Navbar from "@/components/navbar";
import Services from "@/components/services";
import Values from "@/components/values";


export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      <Navbar />
      <Hero />
      <Services />
      <Values />
      <ContactForm />

      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
           Modern Web Solutions.
          </p>
        </div>
      </footer>
    </main>
  )
}