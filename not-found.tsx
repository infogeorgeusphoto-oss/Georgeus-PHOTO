import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="container-shell flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-4xl font-semibold text-white">Page not found</h1>
      <p className="mt-4 max-w-xl text-sm leading-7 text-mist/70">
        The page you requested does not exist. Return to the homepage and continue exploring the portfolio.
      </p>
      <Link
        href="/en"
        className="mt-8 inline-flex rounded-full bg-white px-5 py-3 text-sm font-medium text-ink"
      >
        Back home
      </Link>
    </main>
  );
}
