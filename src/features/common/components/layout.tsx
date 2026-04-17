import HeaderNav from "./header-nav";
import Footer from "./footer";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen dark:bg-zinc-900 dark:text-white bg-gray-50 text-gray-900 transition-colors">
      <HeaderNav />
      <main className="container mx-auto p-4">{children}</main>
      <Footer />
    </div>
  );
}
