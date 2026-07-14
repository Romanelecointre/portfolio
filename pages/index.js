import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ArticleCard from '../components/ArticleCard';
import articles from '../data/articles.json';

export default function Home() {
  return (
    <>
      <Head>
        <title>Essay Portfolio - Geopolitics & Economics</title>
        <meta name="description" content="A collection of essays and articles on geopolitics and economics" />
      </Head>
      <Navbar />
      <div className="hero-section">
        <div className="container-lg">
          <h1>Welcome to My Essay Portfolio</h1>
          <p>Exploring ideas in Geopolitics and Economics</p>
        </div>
      </div>
      <div className="container-lg" style={{ marginBottom: '4rem' }}>
        <h2 className="category-title">Latest Essays</h2>
        <div className="row">
          {articles.map((article) => (
            <div key={article.id} className="col-md-6 col-lg-4">
              <ArticleCard article={article} />
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
}
