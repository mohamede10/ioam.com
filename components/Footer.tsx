import SocialLinks from "./SocialLinks"; // Assurez-vous d'importer le composant

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-blue-900 to-blue-900 text-white">
      {/* Conteneur principal du Footer */}
      <div className="w-full px-4 sm:px-6 lg:px-10 py-12">

        {/* Grille pour mettre le texte à gauche et les réseaux à droite */}
        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 items-center mb-12">

          {/* Partie Gauche : CTA */}
          <div className="text-center md:text-left">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Prêt à collaborer avec COTECH SERVICES ?
            </h2>
            <p className="text-lg text-white mb-8">
              Contactez-nous pour discuter de vos projets technologiques
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <a className="px-8 py-3 bg-white text-blue-900 rounded-lg font-semibold hover:bg-gray-100 transition shadow-lg"
                href="https://wa.me/224610093485?text=Bonjour%20COTECH%20SERVICES%2C%20je%20suis%20int%C3%A9ress%C3%A9%20par%20vos%20services.%20Pouvez-vous%20me%20renseigner%20%3F%0A%0A--Source--%0A%20Message%20envoy%C3%A9%20depuis%20mon%20site%20web%20cotechservices.com"
              >
                WhatsApp : +224 610 093 485
              </a>
              <a
                href="/services"
                className="px-8 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition"
              >
                Découvrir nos services
              </a>
            </div>
          </div>

          {/* Partie Droite : Réseaux Sociaux */}
          <div className="flex justify-center md:justify-end">
            {/* 
              On surcharge les styles du composant SocialLinks ici :
              - On enlève la bordure du haut sur PC ([&>div]:md:border-t-0)
              - On ajoute une bordure à gauche sur PC ([&>div]:md:border-l)
              - On ajuste les marges ([&>div]:md:pt-0, [&>div]:md:pl-10)
            */}
            <SocialLinks
              variant="light"
              showContact={true}
              className="w-full max-w-lg [&>div]:border-t-0 md:[&>div]:border-l md:[&>div]:border-t-0 md:[&>div]:pl-10 md:[&>div]:pt-0"
            />
          </div>

        </div>

        {/* Copyright tout en bas */}
        <div className="border-t border-blue-500/50 pt-6 text-center text-white text-sm">
          © 2022 cotechservices.com - Tous droits réservés
        </div>

      </div>
    </footer>
  );
}