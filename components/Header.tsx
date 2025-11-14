'use client'
import Link from 'next/link'
export default function Header(){
 return (
  <header className="fixed top-0 left-0 right-0 bg-black/80 py-4 px-6 flex justify-between">
    <Link href="/" className="font-bold text-xl">StreamClone</Link>
    <nav className="flex gap-4"><Link href="/">Home</Link></nav>
  </header>
 )
}