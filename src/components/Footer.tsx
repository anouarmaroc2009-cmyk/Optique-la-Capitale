export default function Footer() {
  return (
    <footer className="border-t border-gold-400/10 py-10 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-display text-lg text-ivory">
          <span className="gold-gradient">Optique</span> La Capitale
        </p>
        <p className="text-ivory/30 text-xs tracking-wide">
          &copy; {new Date().getFullYear()} Optique La Capitale. Tous droits
          réservés.
        </p>
      </div>
    </footer>
  );
}
