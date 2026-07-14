import Link from 'next/link';
import { useRouter } from 'next/router';

const Navbar = () => {
  const router = useRouter();

  const isActive = (path) => router.pathname === path ? 'active' : '';

  return (
    <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container-lg">
        <Link href="/" className="navbar-brand">
          📚 Essay Portfolio
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link href="/" className={`nav-link ${isActive('/')}`}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/geopolitics" className={`nav-link ${isActive('/geopolitics')}`}>
                Geopolitics
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/economics" className={`nav-link ${isActive('/economics')}`}>
                Economics
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
