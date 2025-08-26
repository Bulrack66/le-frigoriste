import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Clock, PhoneCall, ShieldCheck, Truck, Wrench } from "lucide-react";

export default function DepannagePage() {
  return (
    <main className='container mx-auto px-4 py-16'>
      <h1 className='text-4xl font-semibold mb-6 flex items-center gap-2'>
        <Truck /> Dépannage rapide
      </h1>
      <Card className='rounded-3xl shadow-xl'>
        <CardContent className='grid md:grid-cols-2 gap-6 items-center'>
          <div>
            <ul className='space-y-2'>
              <li className='flex items-center gap-2'>
                <Clock /> Intervention immédiate
              </li>
              <li className='flex items-center gap-2'>
                <ShieldCheck /> Techniciens certifiés F-Gaz
              </li>
              <li className='flex items-center gap-2'>
                <Wrench /> Diagnostic & réparation
              </li>
            </ul>
          </div>
          <div className='flex flex-col gap-3'>
            <Button asChild size='lg' className='w-full rounded-2xl'>
              <a href='tel:+33123456789'>
                <PhoneCall /> 01 23 45 67 89
              </a>
            </Button>
            <Button
              asChild
              size='lg'
              variant='outline'
              className='w-full rounded-2xl'
            >
              <a href='/contact'>Demander une intervention</a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
