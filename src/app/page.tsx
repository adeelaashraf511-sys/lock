export default function Home() {
  return (
    <section className="text-center space-y-4">
      <img
        src="/profile.jpg"
        alt="Adeela"
        className="mx-auto w-40 h-40 rounded-full shadow-lg"
      />
      <h1 className="text-4xl font-bold text-blue-600 dark:text-blue-400">
        Hi, I’m Adeela 👋
      </h1>
      <p className="text-lg">
        I’m a passionate web developer skilled in Next.js, React, and TailwindCSS.
        I love building clean, modern, and responsive websites.
      </p>
    </section>
  );
}
