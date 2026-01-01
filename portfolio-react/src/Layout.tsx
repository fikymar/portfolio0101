import Header from "./components/Header";
import Aside from "./components/Aside";
import Footer from "./components/Footer";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="bg-zinc-100 text-black min-h-screen">
      <main>
        <Header />

        <section>{children}</section>

        <Aside />
        <Footer />
      </main>
    </div>
  );
}
