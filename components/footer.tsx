export function Footer() {
  return (
    <footer className="border-t border-border px-6 md:px-12 lg:px-20 py-6">
      <p className="text-sm text-muted-foreground text-center">
        © {new Date().getFullYear()} Yevhen Kryvtsov. All rights reserved.
      </p>
    </footer>
  )
}
