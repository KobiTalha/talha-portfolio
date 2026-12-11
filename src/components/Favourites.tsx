import { favouriteGroups, fewFacts } from "@/data/favourites";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Favourites() {
  return (
    <section id="favourites" className="section wrap">
      <SectionHeading label="favourites" />
      {favouriteGroups.map((group) => (
        <div key={group.id} className="fav-group">
          <h3 className="fav-group-title">{group.title},</h3>
          <div className="fav-grid">
            {group.items.map((item) => (
              <Reveal key={item.title} className="fav-card">
                <span className="fav-kind">{group.kind}</span>
                <h3>{item.title}</h3>
                <p>{item.take}</p>
              </Reveal>
            ))}
          </div>
        </div>
      ))}
      <div className="fav-group">
        <h3 className="fav-group-title">a few facts,</h3>
        <ul className="facts-list">
          {fewFacts.map((fact) => (
            <li key={fact}>{fact}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
