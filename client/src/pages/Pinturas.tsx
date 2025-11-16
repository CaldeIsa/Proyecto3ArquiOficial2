import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Loader2 } from "lucide-react";
import Comments from "@/components/Comments";

interface Pintura {
  id: string;
  titulo: string;
  año: string;
  artista_id: string;
  imagen: string;
}

export default function Pinturas() {
  const [pinturas, setPinturas] = useState<Pintura[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function cargarPinturas() {
      try {
        const response = await fetch("/data/indices.json");
        const indices = await response.json();

        const pinturasData = await Promise.all(
          indices.pinturas.map(async (id: string) => {
            const res = await fetch(`/data/pinturas/${id}.json`);
            return res.json();
          })
        );

        setPinturas(pinturasData);
      } catch (error) {
        console.error("Error cargando pinturas:", error);
      } finally {
        setLoading(false);
      }
    }

    cargarPinturas();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="py-16 md:py-24">
      <div className="container">
        <div className="mb-12 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 text-foreground tracking-tighter">
            Pinturas Famosas
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mt-4">
            Explora una colección de las obras maestras más icónicas de la historia del arte
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {pinturas.map((pintura) => (
            <Link key={pintura.id} href={`/pintura/${pintura.id}`}>
              <Card className="overflow-hidden hover:shadow-2xl transition-shadow cursor-pointer h-full group">
                <div className="aspect-[4/3] overflow-hidden bg-muted rounded-t-lg">
                  <img
                    src={`/images/pinturas/${pintura.imagen}`}
                    alt={pintura.titulo}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-4">
                  <h3 className="text-lg font-bold mb-1 text-foreground truncate">
                    {pintura.titulo}
                  </h3>
                  <p className="text-xs text-muted-foreground">{pintura.año}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      <Comments 
        title="Comentarios"
        description="Comparte tu opinión sobre estas obras maestras de la historia del arte."
      />
    </div>
  );
}
