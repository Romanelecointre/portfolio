import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ArticleCard from '../components/ArticleCard';
import articles from '../data/articles.json';

export default function Geopolitics() {
  const geopoliticsArticles = articles.filter(article => article.category === 'geopolitics');

  return (
    <>
      <Head>
        <title>Geopolitics - Essay Portfolio</title>
        <meta name="description" content="Essays and articles on geopolitics" />
      </Head>
      <Navbar />
      <div className="hero-section">
        <div className="container-lg">
          <h1>Geopolitics</h1>
          <p>Analysis of global politics, international relations, and regional conflicts</p>
        </div>
      </div>
      <div className="container-lg" style={{ marginBottom: '4rem' }}>
        {geopoliticsArticles.length > 0 ? (
          <>
            <h2 className="category-title">Geopolitics Articles</h2>
            <div className="row">
              {geopoliticsArticles.map((article) => (
                <div key={article.id} className="col-md-6 col-lg-4">
                  <ArticleCard article={article} />
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="no-articles">No articles found in this category yet.</div>
        )}
      </div>
      <Footer />
    </>
  );
}
