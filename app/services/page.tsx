import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Building2,
  CheckCircle2,
  Snowflake,
  ThermometerSun,
} from "lucide-react";

export default function ServicesPage() {
  const services = [
    {
      icon: Snowflake,
      title: "Froid industriel",
      points: [
        "Groupes d’eau glacée",
        "Chambres froides",
        "Process industriel",
      ],
    },
    {
      icon: Building2,
      title: "Froid commercial",
      points: ["Vitrines & meubles", "Salles serveurs", "Laboratoires"],
    },
    {
      icon: ThermometerSun,
      title: "Climatisation",
      points: ["VRV/VRF", "Pompes à chaleur", "CTA"],
    },
  ];
  return (
    <main className='container mx-auto px-4 py-16'>
      <h1 className='text-4xl font-semibold mb-8'>Nos expertises</h1>
      <div className='grid md:grid-cols-3 gap-6'>
        {services.map((s, i) => (
          <Card key={i} className='rounded-2xl'>
            <CardHeader>
              <CardTitle className='flex items-center gap-2 text-xl'>
                <s.icon /> {s.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className='space-y-2'>
                {s.points.map((p, j) => (
                  <li key={j} className='flex items-center gap-2'>
                    <CheckCircle2 /> {p}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
