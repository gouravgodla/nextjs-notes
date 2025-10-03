import Link from "next/link";

export default function ProductList() {
  const productId = 100;
  return (
    <>
      <Link href="/">Home</Link>
      <h1>Products List</h1>
      <h1>
        <Link href="/products/1">Products 1</Link>
      </h1>
      <h1>
        <Link href="/products/2" replace>
          Products 2
        </Link>
      </h1>
      <h1>
        <Link href={`/products/${productId}`}>Products {productId}</Link>
      </h1>
    </>
  );
}
