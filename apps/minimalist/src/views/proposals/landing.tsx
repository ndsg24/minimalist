'use client';

import { ProposalLanding } from '@shop/storefront/views/proposals/landing';
import { Hero } from '../../widgets/editorial/hero';

export function Landing() {
  return (
    <ProposalLanding
      design="minimalist"
      sections={['brands', 'collections', 'guide', 'community', 'story', 'store', 'suppliers']}
      Hero={Hero}
    />
  );
}
