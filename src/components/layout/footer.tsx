export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-12">
      <div className="container mx-auto px-4 py-6 text-center text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Hufflepuff Herbology Handbook. All rights reserved.</p>
        <p className="text-sm mt-1">For educational and entertainment purposes only.</p>
      </div>
    </footer>
  );
}
