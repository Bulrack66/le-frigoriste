"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Ici tu peux ajouter l'appel à ton API d'authentification
    alert(`Email: ${email}\nPassword: ${password}`);
  };

  return (
    <main className='min-h-screen flex items-center justify-center bg-slate-50'>
      <Card className='w-full max-w-md rounded-2xl shadow-lg'>
        <CardHeader>
          <CardTitle className='text-2xl text-center'>Connexion</CardTitle>
        </CardHeader>
        <CardContent>
          <form className='grid gap-4' onSubmit={handleSubmit}>
            <label className='grid gap-2'>
              <span>Email</span>
              <input
                type='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className='rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-300'
              />
            </label>
            <label className='grid gap-2'>
              <span>Mot de passe</span>
              <input
                type='password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className='rounded-xl border px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-300'
              />
            </label>
            <Button type='submit' className='w-full rounded-2xl mt-2'>
              Se connecter
            </Button>
          </form>
          <p className='mt-4 text-sm text-center text-slate-500'>
            Pas encore de compte ?{" "}
            <a href='#' className='text-sky-500 hover:underline'>
              Créer un compte
            </a>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
