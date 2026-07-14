import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import articles from '../../data/articles.json';

export default function Article({ article }) {
  if (!article) {
    return (
      <>
        <Navbar />
        <div className="container-lg" style={{ marginTop: '3rem', textAlign: 'center' }}>
          <h1>Article not found</h1>
          <Link href="/">← Back to Home</Link>
        </div>
        <Footer />
      </>
    );
  }

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <>
      <Head>
        <title>{article.title} - Essay Portfolio</title>
        <meta name="description" content={article.excerpt} />
      </Head>
      <Navbar />
      <div className="container-lg" style={{ marginTop: '3rem', marginBottom: '4rem' }}>
        <Link href={article.category === 'geopolitics' ? '/geopolitics' : '/economics'} className="back-link">
          ← Back to {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
        </Link>
        <article className="article-full-content">
          <h1>{article.title}</h1>
          <div className="article-full-meta">
            <div className="article-meta">
              <span>✍️ {article.author}</span>
              <span>📅 {formatDate(article.date)}</span>
              <span className={`badge-category ${article.category}`}>
                {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
              </span>
            </div>
          </div>
          <p>{article.content}</p>
        </article>
      </div>
      <Footer />
    </>
  );
}

export async function getStaticProps({ params }) {
  const article = articles.find(a => a.id === parseInt(params.id));
  return {
    props: {
      article: article || null,
    },
  };
}

export async function getStaticPaths() {
  const paths = articles.map(article => ({
    params: { id: article.id.toString() },
  }));
  return {
    paths,
    fallback: false,
  };
}
