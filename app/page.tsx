"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MotionConfig, motion } from "framer-motion";
import Link from "next/link";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion='user'>
      <main className='min-h-screen bg-gradient-to-b from-sky-50 to-white'>
        <section className='container mx-auto px-4 py-28 text-center'>
          <Badge className='mb-4'>Interventions 24/7</Badge>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className='text-5xl font-bold'
          >
            Froid industriel & climatisation
          </motion.h1>
          <p className='mt-4 text-lg text-slate-700'>
            Maintenance, dépannage et contrats pour vos installations
            frigorifiques et climatisation.
          </p>
          <div className='mt-6 flex justify-center gap-4'>
            <Button asChild>
              <Link href='/depannage'>Dépannage rapide</Link>
            </Button>
            <Button asChild variant='outline'>
              <Link href='/contrats'>Nos contrats</Link>
            </Button>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}
