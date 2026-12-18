export type Janela = { kind: string; percentUsed: number; resetsAt?: string }

export type Medida = { janelas: Janela[]; usd: number | null }

declare module 'claude-code' {
  interface PluginState {
    'barra-limites': { medida: Shaped<Medida | null>; isOculta: boolean }
  }
}
