
import Hero from './Pages/Hero/page';
import Vision from './Pages/Vision/page';
import About from './Pages/About/page';
import Experience from './Pages/About/Experience/page';
import Counseling from './Pages/Offerings/MBA-Counselling/page';
import Courses from './Pages/Offerings/Courses/page';
import Contact from './Pages/Contact/page';

export default function Home() {
  return (
    <>
      <Hero />
      <Vision />
      <About />
      <Experience />
      <Counseling />
      <Courses />
      <Contact />
    </>
  );
}
