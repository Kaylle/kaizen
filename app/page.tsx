import { Header } from '@/components/header/Header';
import { Hero } from '@/components/home/Hero';
import { About } from '@/components/about/About';
import { Menu } from '@/components/menu/Menu';
import { Contact } from '@/components/contact/Contact';
import { Footer } from '@/components/footer/Footer';
import { UpBtn } from '@/components/ui/UpBtn';

export default function Home() {
    return (
        <main>
            <Header />
            <Hero />
            <About />
            <Menu />
            <Contact />
            <Footer />
            <UpBtn/>
        </main>
    );
}
