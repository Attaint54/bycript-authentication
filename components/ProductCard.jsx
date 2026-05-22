import Link from "next/link";

export default function ProductCard({ item }) {
  return (
    <Link href={`/product/${item.id}`}>
      <div className="card">
        <img src={item.thumbnail} />

        <div className="cardBody">
          <h3>{item.title}</h3>
          <p className="price">Rs {item.price}</p>
          <p className="small">{item.category}</p>
        </div>
      </div>
    </Link>
  );
}