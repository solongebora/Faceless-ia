import Head from 'next/head'

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <Head>
        <title>Faceless AI Store</title>
      </Head>

      <h1 className="text-4xl font-bold mb-6">🚀 Faceless AI Store</h1>
      <p className="mb-10 text-lg text-gray-700">Produits digitaux générés par IA</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full">
        
        {/* Produit gratuit */}
        <div className="bg-white p-6 rounded-2xl shadow-md flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">Ebook Gratuit : Guide IA</h2>
          <p className="text-gray-600 mb-4">Découvrez les bases de l'IA appliquée au business.</p>
          <a href="/ebook-gratuit.pdf" download className="bg-green-500 text-white px-4 py-2 rounded-xl shadow hover:bg-green-600">
            Télécharger Gratuitement
          </a>
        </div>

        {/* Produit premium 1 */}
        <div className="bg-white p-6 rounded-2xl shadow-md flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">Pack 100 Prompts IA</h2>
          <p className="text-gray-600 mb-4">Accédez à 100 prompts puissants pour booster vos ventes.</p>
          <button onClick={() => alert('Stripe sera intégré ici.')} className="bg-blue-500 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-600">
            Passer en Pro
          </button>
        </div>

        {/* Produit premium 2 */}
        <div className="bg-white p-6 rounded-2xl shadow-md flex flex-col items-center">
          <h2 className="text-xl font-semibold mb-4">Template Business IA</h2>
          <p className="text-gray-600 mb-4">Un template clé-en-main pour lancer votre business automatisé.</p>
          <button onClick={() => alert('Stripe sera intégré ici.')} className="bg-blue-500 text-white px-4 py-2 rounded-xl shadow hover:bg-blue-600">
            Passer en Pro
          </button>
        </div>

      </div>
    </div>
  )
}
