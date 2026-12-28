import { Link } from 'react-router-dom';

export default function AboutUs() {
  return <main className="about-page"><div className="about-photo"><img src="/plants/monstera.svg" alt="Illustration of a lush tropical houseplant" /></div><section className="about-copy"><span className="eyebrow">OUR LITTLE CORNER OF GREEN</span><h1>Good plants.<br /><em>Good energy.</em></h1><p>Paradise Nursery helps people make room for nature at home. We choose healthy, characterful houseplants and pair them with clear care guidance, so every new leaf feels like a small win.</p><p>From our first easy-care pothos to a statement-making fiddle leaf fig, we believe there is a plant for every space and every kind of plant parent.</p><Link className="button" to="/plants">Meet the plants</Link></section></main>;
}
