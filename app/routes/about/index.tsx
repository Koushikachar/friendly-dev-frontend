const AboutPage = () => {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 bg-gray-900">
      <div className="flex flex-col md:flex-row md:items-start items-center gap-10 mb-12">
        <img
          src="/images/anime.jpg"
          alt="profile"
          className="w-40 h-40 rounded-full object-cover border-4
        border-blue-500 shadow-md"
        />
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Hey, I'm Koushik 👋
          </h1>
          <p className="text-gray-300 text-lg"></p>I am passionate about
          building web applications and take pride in crafting pixel-perfect,
          user-friendly frontends with clean and reusable code. I enjoy bringing
          designs to life and optimizing user experiences. Currently, I’m diving
          deeper into backend technologies to enhance my full-stack development
          skills while continually refining my frontend expertise.
        </div>
      </div>

      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-white mb-4">My Mission</h2>
        <p className="text-gray-300 leading-relaxed">
          Once I discovered how coding could transform not just my career but my
          mindset, I realized development isn’t just technical — it’s a form of
          personal growth. Every project I create reflects that journey and my
          commitment to building meaningful, impactful experiences
        </p>
      </div>
      <h2 className="text-2xl font-semibold text-white mb-4">🚀 Tech I Use</h2>
      <ul className="flex flex-wrap gap-4 text-sm text-gray-300">
        {[
          "Javascript",
          "React",
          "Next.js",
          "Express",
          "Tailwind CSS",
          "Node.js",
          "Drizzle",
          "Prisma",
          "MongoDB",
          "PostgreSQL",
          "Appwrite",
          "Docker",
        ].map((tech) => (
          <li key={tech} className="bg-gray-700 px-3 py-1 rounded-md">
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AboutPage;
