import type { DetailedHTMLProps, HTMLAttributes } from "react";

declare module "react" {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      "iconify-icon": DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & { icon: string; width?: number; height?: number };
    }
  }
}

export function Icone({ nome, tamanho }: { nome: string; tamanho: number }) {
  // O componente do Iconify desenha o ícone depois de carregar, por isso o aviso de hidratação é ignorado.
  return <iconify-icon icon={nome} width={tamanho} aria-hidden="true" suppressHydrationWarning />;
}
