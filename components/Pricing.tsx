'use client';

import React from 'react';

export default function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: 29,
      period: 'month',
      features: [
        'Design Consultation',
        'Up to 5 pages',
        'Mobile Responsive',
        'SEO Optimization',
        'Basic Support',
      ],
      highlighted: false,
    },
    {
      name: 'Professional',
      price: 49,
      period: 'month',
      features: [
        'Everything in Starter',
        'Up to 15 pages',
        'Advanced Features',
        'Priority Support',
        'Analytics Setup',
        'Monthly Reports',
      ],
      highlighted: true,
    },
    {
      name: 'Enterprise',
      price: 99,
      period: 'month',
      features: [
        'Everything in Professional',
        'Unlimited pages',
        'Custom Integrations',
        '24/7 Dedicated Support',
        'Performance Optimization',
        'Regular Updates',
      ],
      highlighted: false,
    },
    {
      name: 'Premium',
      price: 199,
      period: 'month',
      features: [
        'Everything in Enterprise',
        'Custom Development',
        'AI Features',
        'Consulting Sessions',
        'White Label Options',
        'Priority Feature Requests',
      ],
      highlighted: false,
    },
  ];

  return (
    <section className="space-y-10">
      <h2 className="text-3xl font-bold text-white">Pricing</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`h-[520px] rounded-xl border p-6 flex flex-col transition
              ${plan.highlighted
                ? 'border-[#ffa500] bg-[#141414] shadow-[0_0_25px_rgba(255,165,0,0.15)]'
                : 'border-neutral-800 bg-[#0f0f0f] hover:border-neutral-600'
              }
            `}
          >
            {/* Header */}
            <div className="mb-6">
              <p
                className={`text-lg font-semibold ${plan.highlighted ? 'text-[#ffa500]' : 'text-white'
                  }`}
              >
                {plan.name}
              </p>

              <div className="flex items-end gap-1 mt-3">
                <span className="text-4xl font-bold text-white">
                  ${plan.price}
                </span>
                <span className="text-sm text-neutral-400">
                  /{plan.period}
                </span>
              </div>
            </div>

            {/* Features */}
            <ul className="space-y-3 flex-1">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex gap-3 text-sm text-neutral-300">
                  <span className="text-[#ffa500]">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <button
              className={`mt-6 w-full rounded-lg py-3 font-semibold transition
                ${plan.highlighted
                  ? 'bg-[#ffa500] text-black hover:bg-[#ff9500]'
                  : 'bg-neutral-800 text-white hover:bg-neutral-700'
                }
              `}
            >
              Get Started
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
