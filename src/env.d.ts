/// <reference types="astro/client" />

interface ImportMetaEnv {
  readonly STRIPE_PICKUP_A: string;
  readonly STRIPE_PICKUP_B: string;
  readonly STRIPE_DELIVERY_A: string;
  readonly STRIPE_DELIVERY_B: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
