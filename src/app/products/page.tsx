export default function Products() {
  const products = [
    { name: "Portfolio Design", price: "$50" },
    { name: "Landing Page", price: "$30" },
  ];

  return (
    <section>
      <h2 className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-4">Products</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {products.map((p) => (
          <div
            key={p.name}
            className="p-4 border rounded-2xl shadow hover:shadow-lg transition"
          >
            <h3 className="font-semibold">{p.name}</h3>
            <p>{p.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
