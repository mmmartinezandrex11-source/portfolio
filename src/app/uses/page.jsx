export const metadata = {
  title: "Tools & Skills | Andre Martinez",
  description: "Tools and strengths Andre Martinez is developing through coursework and projects.",
};

const categories = [
  { name: "Development", items: ["Python", "React", "Next.js", "Tailwind CSS"] },
  { name: "Hardware", items: ["Raspberry Pi"] },
  { name: "Productivity", items: ["Microsoft Word", "PowerPoint"] },
  { name: "Languages", items: ["English", "Spanish"] },
];

export default function Uses() {
  return (
    <main className="page uses-page">
      <header className="uses-intro">
        <h1 className="uses-title">Tools I use to learn, build, and communicate.</h1>
        <p className="uses-item-description">
          These are tools and skills I have worked with through coursework and hands-on projects.
        </p>
      </header>
      <div className="uses-categories">
        {categories.map((category) => (
          <section className="uses-category" key={category.name}>
            <h2 className="uses-category-title">{category.name}</h2>
            <ul className="uses-list">
              {category.items.map((item) => (
                <li className="uses-item" key={item}>
                  <span className="uses-logo-tile" aria-hidden="true">{item.slice(0, 2)}</span>
                  <div className="uses-item-copy">
                    <h3 className="uses-item-title">{item}</h3>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
