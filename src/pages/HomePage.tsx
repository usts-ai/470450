import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const adventures = [
    {
      id: 1,
      title: 'Traversée des Alpes',
      description: 'Parcourez les plus beaux cols alpins sur votre moto trail',
      image: 'https://images.unsplash.com/photo-1558980664-1db506751c6a?w=800&q=80',
      stats: { distance: '1200 km', duration: '7 jours', difficulty: 'Difficile' },
    },
    {
      id: 2,
      title: 'Route des Pyrénées',
      description: 'Découvrez les paysages époustouflants des Pyrénées',
      image: 'https://images.unsplash.com/photo-1558980663-3685c1d673c8?w=800&q=80',
      stats: { distance: '800 km', duration: '5 jours', difficulty: 'Moyen' },
    },
    {
      id: 3,
      title: 'Côte Atlantique',
      description: 'Longez les côtes atlantiques pour une aventure océane',
      image: 'https://images.unsplash.com/photo-1558980664-769d59546b3d?w=800&q=80',
      stats: { distance: '1500 km', duration: '10 jours', difficulty: 'Facile' },
    },
  ];

  const features = [
    {
      icon: '🗺️',
      title: 'Itinéraires détaillés',
      description: 'Accédez à des centaines d\'itinéraires vérifiés par la communauté',
    },
    {
      icon: '👥',
      title: 'Communauté active',
      description: 'Rejoignez des milliers de passionnés de moto trail',
    },
    {
      icon: '📸',
      title: 'Partage d\'expériences',
      description: 'Publiez vos aventures et inspirez d\'autres riders',
    },
    {
      icon: '⚡',
      title: 'Conseils experts',
      description: 'Bénéficiez des conseils de riders expérimentés',
    },
  ];

  const stats = [
    { value: '10K+', label: 'Membres actifs' },
    { value: '500+', label: 'Itinéraires' },
    { value: '50K+', label: 'Photos partagées' },
    { value: '24/7', label: 'Support communautaire' },
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <Header />

      <section
        id="accueil"
        ref={heroRef}
        className="relative h-screen flex items-center justify-center overflow-hidden"
      >
        <motion.div
          style={{ y, opacity }}
          className="absolute inset-0 z-0"
        >
          <img
            src="https://images.unsplash.com/photo-1558980664-1db506751c6a?w=1920&q=80"
            alt="Moto trail"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative z-10 text-center px-4 max-w-4xl mx-auto"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-orange-500 via-orange-400 to-yellow-500 bg-clip-text text-transparent"
          >
            L'aventure vous attend
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-xl md:text-2xl text-gray-300 mb-8"
          >
            Rejoignez la communauté TrailRider et partagez vos road trips moto trail
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(249, 115, 22, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full font-semibold text-lg"
            >
              Commencer l'aventure
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-transparent border-2 border-orange-500 text-orange-500 rounded-full font-semibold text-lg hover:bg-orange-500/10 transition-colors"
            >
              Découvrir les itinéraires
            </motion.button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-white text-4xl"
          >
            ⬇️
          </motion.div>
        </motion.div>
      </section>

      <section className="py-20 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">
                Pourquoi TrailRider ?
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              La plateforme qui rassemble tous les passionnés de moto trail
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <FeatureCard key={feature.title} feature={feature} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section id="aventures" className="py-20 bg-gray-900">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">
                Aventures populaires
              </span>
            </h2>
            <p className="text-gray-400 text-lg">
              Découvrez les road trips les plus appréciés par la communauté
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {adventures.map((adventure, index) => (
              <AdventureCard key={adventure.id} adventure={adventure} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                  className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent mb-2"
                >
                  {stat.value}
                </motion.div>
                <div className="text-gray-400 text-sm md:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="communaute" className="py-20 bg-gradient-to-b from-gray-900 to-black">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">
                Rejoignez la communauté
              </span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
              Partagez vos aventures, découvrez de nouveaux itinéraires et connectez-vous avec d'autres passionnés
            </p>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(249, 115, 22, 0.4)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full font-semibold text-lg"
            >
              S'inscrire gratuitement
            </motion.button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

const FeatureCard: React.FC<{ feature: { icon: string; title: string; description: string }; index: number }> = ({
  feature,
  index,
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="bg-gray-800/50 backdrop-blur-sm p-6 rounded-2xl border border-gray-700 hover:border-orange-500/50 transition-all duration-300"
    >
      <div className="text-5xl mb-4">{feature.icon}</div>
      <h3 className="text-xl font-semibold mb-2 text-orange-500">{feature.title}</h3>
      <p className="text-gray-400">{feature.description}</p>
    </motion.div>
  );
};

const AdventureCard: React.FC<{
  adventure: {
    id: number;
    title: string;
    description: string;
    image: string;
    stats: { distance: string; duration: string; difficulty: string };
  };
  index: number;
}> = ({ adventure, index }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      whileHover={{ y: -10 }}
      className="bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 hover:border-orange-500/50 transition-all duration-300 group"
    >
      <div className="relative h-64 overflow-hidden">
        <motion.img
          src={adventure.image}
          alt={adventure.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.5 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-2xl font-bold text-white mb-2">{adventure.title}</h3>
        </div>
      </div>
      <div className="p-6">
        <p className="text-gray-400 mb-4">{adventure.description}</p>
        <div className="flex flex-wrap gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <span className="text-orange-500">📍</span>
            <span className="text-gray-300">{adventure.stats.distance}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-orange-500">⏱️</span>
            <span className="text-gray-300">{adventure.stats.duration}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-orange-500">⚡</span>
            <span className="text-gray-300">{adventure.stats.difficulty}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default HomePage;
