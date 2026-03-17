'use client'
import { Check } from 'lucide-react';

const plans = [
  { name: 'Basic', price: '$49', features: ['Core Monitoring', '1 Server', 'Weekly Reports'] },
  { name: 'Pro', price: '$199', features: ['Advanced Threat Detection', 'Up to 10 Servers', '24/7 Support', 'Custom Firewall'], highlight: true },
  { name: 'Enterprise', price: 'Custom', features: ['Unlimited Nodes', 'Global CDN Security', 'Dedicated Engineer'] }
];

export const Pricing = () => (
  <section className="py-24 px-6 bg-background">
    <div className="max-w-7xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-16">Scalable Security Plans</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, i) => (
          <div key={i} className={`p-8 rounded-2xl border ${plan.highlight ? 'border-primary bg-primary/5' : 'border-border bg-white/[0.02]'}`}>
            <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
            <div className="text-4xl font-bold mb-6">{plan.price}<span className="text-sm text-muted font-normal">/mo</span></div>
            <ul className="space-y-4 mb-8">
              {plan.features.map((f, j) => (
                <li key={j} className="flex items-center gap-2 text-sm text-muted">
                  <Check size={16} className="text-primary" /> {f}
                </li>
              ))}
            </ul>
            <button className={`w-full py-3 rounded-lg font-bold transition-all ${plan.highlight ? 'bg-primary text-black' : 'bg-white/5 border border-border hover:bg-white/10'}`}>
              Choose Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  </section>
);