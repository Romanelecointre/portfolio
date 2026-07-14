import Link from 'next/link';

const ArticleCard = ({ article }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="article-card">
      <div className="article-card-header">
        <h2 className="article-card-title">{article.title}</h2>
        <div className="article-meta">
          <span>✍️ {article.author}</span>
          <span>📅 {formatDate(article.date)}</span>
          <span className={`badge-category ${article.category}`}>
            {article.category.charAt(0).toUpperCase() + article.category.slice(1)}
          </span>
        </div>
      </div>
      <div className="article-card-body">
        <p className="article-excerpt">{article.excerpt}</p>
        <Link href={`/articles/${article.id}`} className="btn-read-more">
          Read More →
        </Link>
      </div>
    </div>
  );
};

export default ArticleCard;
