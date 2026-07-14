import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ArticleCard from '../components/ArticleCard';
import articles from '../data/articles.json';

export default function Economics() {
  const economicsArticles = articles.filter(article => article.category === 'economics');

  return (
    <>
      <Head>
        <title>Economics - Essay Portfolio</title>
        <meta name="description" content="Essays and articles on economics" />
      </Head>
      <Navbar />
      <div className="hero-section">
        <div className="container-lg">
          <h1>Economics</h1>
          <p>Insights into economic theory, policy, markets, and global finance</p>
        </div>
      </div>
      <div className="container-lg" style={{ marginBottom: '4rem' }}>
        {economicsArticles.length > 0 ? (
          <>
            <h2 className="category-title">Economics Articles</h2>
            <div className="row">
              {economicsArticles.map((article) => (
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
