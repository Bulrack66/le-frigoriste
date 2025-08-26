import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function ContratsPage() {
  const contrats = [
    {
      tier: "Essentiel",
      price: "à partir de 49€/mois",
      features: ["1–2 visites/an", "Contrôle F-Gaz", "Rapports PDF"],
      highlight: false,
    },
    {
      tier: "Sérénité",
      price: "à partir de 89€/mois",
      features: [
        "2–3 visites/an",
        "Astreinte prioritaire",
        "Main d’œuvre réduite",
      ],
      highlight: true,
    },
    {
      tier: "Premium 24/7",
      price: "sur devis",
      features: [
        "4 visites/an",
        "Astreinte 24/7",
        "Pièces stratégiques stockées",
      ],
      highlight: false,
    },
  ];
  return (
    <main className='container mx-auto px-4 py-16'>
      <h1 className='text-4xl font-semibold mb-8'>Contrats de maintenance</h1>
      <div className='grid md:grid-cols-3 gap-6'>
        {contrats.map((c, i) => (
          <Card
            key={i}
            className={`rounded-2xl h-full ${
              c.highlight ? "ring-2 ring-sky-300 shadow-lg" : ""
            }`}
          >
            <CardHeader>
              <CardTitle className='flex justify-between text-xl'>
                {c.tier} {c.highlight && <Badge>Populaire</Badge>}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className='text-2xl font-semibold mb-4'>{c.price}</p>
              <ul className='space-y-2'>
                {c.features.map((f, j) => (
                  <li key={j} className='flex items-center gap-2'>
                    <CheckCircle2 /> {f}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className='mt-6 w-full rounded-2xl'
                variant={c.highlight ? "default" : "outline"}
              >
                <a href='/contact'>Demander un devis</a>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
