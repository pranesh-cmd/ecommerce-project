import { Header } from '../components/Header';
import './NotFoundPage.css';

export function NotFoundPage({cart}) {
  return (
    <>
      <title>404 Page Not Found</title>
      <Link rel="icon" type="image/svg+xml" href="home-favicon.png" />

      <Header />
        <Header cart={cart} />

      <div className="not-found-message">
        Page not found
      </div>
    </>
  );
}