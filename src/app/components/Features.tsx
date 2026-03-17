// src/app/components/Features.tsx
'use client'

import { motion } from 'framer-motion';
import { ShieldAlert, BarChart3, Binary, Lock } from 'lucide-react';

const features = [
  {
    icon: ShieldAlert,
    title: 'Automated Threat Mitigation',
    description: 'AI-driven systems that detect and neutralize 99.9% of security breaches before they impact your data.'
  },
  {
    icon: BarChart3,
    title: 'Real-time Infrastructure Insights',
    description: 'Deep network analytics and performance monitoring through our intuitive secure dashboard.'
  },
  {
    icon: Binary,
    title: 'Advanced API Protection',
    description: 'Scalable solutions for securing your REST and GraphQL endpoints against injection and DDoS attacks.'
  },
  {
    icon: Lock,
    title: 'End-to-End Encryption',
    description: 'AES-256 grade encryption for data in transit and at rest, ensuring absolute data privacy.'
  },
];

export const Features = () => {
  return (
    <section className="w-full bg-background py-24 px-4 border-t border-border">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground text-center mb-16">
          Secure. Scalable. Invisible to Attackers.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
              viewport={{ once: true, amount: 0.3 }}
              className="p-8 rounded-2xl border border-border bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-300 flex flex-col items-start gap-4 hover:border-primary/30 group"
            >
              <div className="p-3 rounded-lg border border-border bg-black group-hover:bg-primary/5 transition-colors">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground pt-3">{feature.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};