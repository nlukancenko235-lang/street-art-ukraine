import { createContext, useContext, useState, useCallback } from 'react';

// The demo artwork that will be "published" after a successful vote
const demoArtwork = {
  id: 'demo-palyanytsia',
  title: 'Паляниця',
  author: 'Арт-колектив «Вогонь»',
  description:
    'Патріотичний мурал «Паляниця» — яскравий символ українського спротиву. Слово-пароль, яке стало культурним кодом нації у 2022 році, зображено у вигляді вогняного напису на стіні житлового будинку. Робота була створена волонтерами та стала одним із найпопулярніших стріт-арт об\'єктів країни.',
  city: 'Одеса, вул. Дерибасівська',
  image: 'https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=800&q=80',
  lat: 46.4846,
  lng: 30.7326,
  medium: 'Аерозольна фарба',
  year: '2022',
  status: 'Збережено',
  views: '0',
};

const DemoPublishContext = createContext(null);

export function DemoPublishProvider({ children }) {
  const [publishedArt, setPublishedArt] = useState(null);

  const publish = useCallback(() => {
    setPublishedArt(demoArtwork);
  }, []);

  const isPublished = publishedArt !== null;

  return (
    <DemoPublishContext.Provider value={{ publishedArt, publish, isPublished }}>
      {children}
    </DemoPublishContext.Provider>
  );
}

export function useDemoPublish() {
  const ctx = useContext(DemoPublishContext);
  if (!ctx) throw new Error('useDemoPublish must be used within DemoPublishProvider');
  return ctx;
}

export { demoArtwork };
