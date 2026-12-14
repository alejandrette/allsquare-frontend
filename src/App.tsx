import { Routes, Route } from "react-router";
import { Button } from "@/components/ui/button";
import { formatCents } from "@/lib/money";

function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">AllSquare</h1>
      <p className="text-muted-foreground">Prueba de dinero: {formatCents(6000)}</p>
      <Button>Funciona</Button>
    </main>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
    </Routes>
  );
}