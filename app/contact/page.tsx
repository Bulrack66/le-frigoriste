import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ContactPage() {
  return (
    <main className='container mx-auto px-4 py-16'>
      <h1 className='text-4xl font-semibold mb-8'>Contactez-nous</h1>
      <div className='grid md:grid-cols-2 gap-8'>
        <Card className='rounded-2xl'>
          <CardHeader>
            <CardTitle>Formulaire</CardTitle>
          </CardHeader>
          <CardContent>
            <form className='grid gap-4' action='/api/contact' method='post'>
              <input
                required
                name='name'
                placeholder='Nom'
                className='rounded-xl border px-3 py-2'
              />
              <input
                name='company'
                placeholder='Entreprise'
                className='rounded-xl border px-3 py-2'
              />
              <input
                required
                type='email'
                name='email'
                placeholder='Email'
                className='rounded-xl border px-3 py-2'
              />
              <input
                type='tel'
                name='phone'
                placeholder='Téléphone'
                className='rounded-xl border px-3 py-2'
              />
              <select
                required
                name='type'
                className='rounded-xl border px-3 py-2'
              >
                <option>Contrat de maintenance</option>
                <option>Dépannage urgent</option>
                <option>Mise en service</option>
                <option>Devis installation</option>
              </select>
              <textarea
                required
                name='message'
                rows={4}
                placeholder='Message'
                className='rounded-xl border px-3 py-2'
              />
              <div className='flex items-center gap-2 text-xs text-slate-500'>
                <input type='checkbox' required /> J’accepte d’être contacté·e
                au sujet de ma demande.
              </div>
              <Button type='submit' className='rounded-2xl mt-2 w-full'>
                Envoyer
              </Button>
            </form>
          </CardContent>
        </Card>
        <div className='space-y-4'>
          <p>Téléphone: 01 23 45 67 89</p>
          <p>Email: contact@votre-entreprise.fr</p>
          <p>Adresse: 12 rue du Froid, 75000 Paris</p>
        </div>
      </div>
    </main>
  );
}
