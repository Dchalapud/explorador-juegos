import Link from "next/link";

export default function Navbar() {

  return (
    <nav className="bg-black text-white p-4 flex justify-between">

      <h1 className="font-bold text-lg">
        FreeToGame Explorer
      </h1>

      <Link href="/">
        Inicio
      </Link>

    </nav>
  );
}