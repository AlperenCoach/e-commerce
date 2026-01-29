import { Link, useLocation, useParams } from 'react-router-dom';
import './Breadcrumb.css';

function Breadcrumb() {
  const location = useLocation();
  const params = useParams();
  const pathnames = location.pathname.split('/').filter((x) => x);

  const getBreadcrumbName = (pathname, isLast) => {
    // Show "Product Detail" if there's a product ID on the ProductDetail page
    if (isLast && params.id && pathname === params.id) {
      return 'Product Detail';
    }
    
    const names = {
      '': 'Home',
      'products': 'Products',
      'cart': 'Cart',
      'checkout': 'Checkout',
      'login': 'Login',
      'register': 'Register',
      'winter-sale': 'Winter Sale',
    };
    return names[pathname] || pathname;
  };

  // Do not show breadcrumb on the Home page
  if (location.pathname === '/') {
    return null;
  }

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol className="breadcrumb-list">
        <li className="breadcrumb-item">
          <Link to="/">Home</Link>
        </li>
        {pathnames.map((name, index) => {
          const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`;
          const isLast = index === pathnames.length - 1;
          const displayName = getBreadcrumbName(name, isLast);

          return (
            <li key={routeTo} className="breadcrumb-item">
              {isLast ? (
                <span className="breadcrumb-current">{displayName}</span>
              ) : (
                <Link to={routeTo}>{displayName}</Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export default Breadcrumb;
