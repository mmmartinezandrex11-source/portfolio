export const metadata = {
  title: "Tools & Skills | Andre Martinez",
  description: "Tools and skills Andre Martinez has practiced through coursework and projects.",
};

const categories = [
  {
    name: "Development",
    items: [
      { name: "Python", icon: "python" },
      { name: "HTML5", icon: "html5" },
      { name: "JavaScript", icon: "javascript" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextdotjs" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "GitHub", icon: "github" },
      { name: "CSS", mark: "CSS", color: "#663399" },
    ],
  },
  {
    name: "Hardware",
    items: [{ name: "Raspberry Pi", icon: "raspberrypi" }],
  },
  {
    name: "Design & productivity",
    items: [
      { name: "Whimsical", mark: "W", color: "#6B4EFF" },
      { name: "Microsoft Word", mark: "W", color: "#185ABD" },
      { name: "PowerPoint", mark: "P", color: "#C43E1C" },
    ],
  },
  {
    name: "Languages",
    items: [
      { name: "English", mark: "EN", color: "#0F766E" },
      { name: "Spanish", mark: "ES", color: "#B45309" },
    ],
  },
];

export default function Uses() {
  return (
    <main className="page uses-page">
      <header className="uses-intro">
        <h1 className="uses-title">Tools I use to learn, build, and communicate.</h1>
        <p className="uses-item-description">
          These are tools and skills I have practiced through coursework and hands-on projects.
        </p>
      </header>
      <div className="uses-categories">
        {categories.map((category) => (
          <section className="uses-category" key={category.name}>
            <h2 className="uses-category-title">{category.name}</h2>
            <ul className="uses-list">
              {category.items.map((item) => (
                <li className="uses-item" key={item.name}>
                  <span className="uses-logo-tile" aria-hidden="true">
                    {item.icon ? (
                      <img
                        className="uses-logo"
                        src={`/portfolio/tools/${item.icon}.svg`}
                        alt=""
                        width="26"
                        height="26"
                      />
                    ) : (
                      <span style={{ color: item.color, fontSize: item.mark.length > 1 ? 11 : 17, fontWeight: 700 }}>
                        {item.mark}
                      </span>
                    )}
                  </span>
                  <div className="uses-item-copy">
                    <h3 className="uses-item-title">{item.name}</h3>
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
