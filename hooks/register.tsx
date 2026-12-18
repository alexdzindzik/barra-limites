import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, SessionRateLimit, SessionCost } from 'claude-code'

import type { Janela, Medida } from '../types'

const medida = atom({ plugin: 'barra-limites', key: 'medida' } as const, null, {
  shape: 'medida-1',
})
const isOculta = atom(
  { plugin: 'barra-limites', key: 'isOculta' } as const,
  false,
)

const NOMES: Record<string, string> = {
  five_hour: 'Limite 5h',
  seven_day: 'Limite semanal',
  spend_limit: 'Limite de gasto',
}
const ORDEM = ['five_hour', 'seven_day', 'spend_limit']

const nome = (kind: string) => NOMES[kind] ?? kind

const restante = (j: Janela) =>
  Math.max(0, Math.min(100, Math.round(100 - j.percentUsed)))

const doisDigitos = (n: number) => String(n).padStart(2, '0')

const renova = (iso: string | undefined) => {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''

  return `renova ${doisDigitos(d.getDate())}/${doisDigitos(d.getMonth() + 1)} ${doisDigitos(d.getHours())}:${doisDigitos(d.getMinutes())}`
}

const dolares = (usd: number) => `US$ ${usd.toFixed(2).replace('.', ',')}`

const cor = (pct: number) =>
  pct > 50 ? 'success' : pct > 20 ? 'warning' : 'error'

const montar = (
  limites: readonly SessionRateLimit[],
  cost: SessionCost | undefined,
): Medida => ({
  janelas: [...limites]
    .map(l => ({
      kind: l.kind,
      percentUsed: l.percentUsed,
      ...(l.resetsAt ? { resetsAt: l.resetsAt } : {}),
    }))
    .sort((a, b) => {
      const ia = ORDEM.indexOf(a.kind)
      const ib = ORDEM.indexOf(b.kind)

      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib)
    }),
  usd: cost ? cost.usd : null,
})

const resumo = (m: Medida) => {
  const partes = m.janelas.map(j => `${nome(j.kind)}: ${restante(j)}% restante`)
  if (m.usd !== null) partes.push(`sessão ~${dolares(m.usd)}`)

  return partes.length > 0 ? partes.join(' · ') : undefined
}

async function guardar($: EngineInterface, m: Medida) {
  await update($, medida, () => m)
  if (!(await read($, isOculta))) $.ui.status(resumo(m))
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const started = await next(e)
    await $.command.register({
      name: 'barra-limites',
      description: 'Mostra ou esconde a barra de limites e gasto',
    })
    const uso = await $.session.usage()
    await guardar($, montar(uso.rateLimits, uso.cost))

    return started
  })

  on('session.measure', async ($, e, next) => {
    await guardar($, montar(e.rateLimits, e.cost))

    return next(e)
  })

  on('command.run', { command: 'barra-limites' }, async $ => {
    const agora = !(await read($, isOculta))
    await update($, isOculta, () => agora)
    const m = await read($, medida)
    $.ui.status(agora || m === null ? undefined : resumo(m))

    return { text: agora ? 'Barra de limites escondida.' : 'Barra de limites à mostra.' }
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const m = await read($, medida)
    const semDados = m === null || (m.janelas.length === 0 && m.usd === null)

    if (e.props.hasSurvey || semDados || (await read($, isOculta))) {
      return next(e)
    }

    const { Box, Text } = $.ui.resolve(e)
    const isTerminal = e.surface === 'terminal'
    const trilho = isTerminal ? 'userMessageBackground' : 'promptBorder'
    const altura = isTerminal ? 1 : 0.3

    return (
      <Box flexDirection="column" gap={isTerminal ? 0 : 'xs'}>
        {m.janelas.map(j => {
          const pct = restante(j)
          const quando = renova(j.resetsAt)

          return (
            <Box flexDirection="row" gap="sm" alignItems="center">
              <Box width={15} flexShrink={0}>
                <Text bold wrap="truncate-end">{nome(j.kind)}</Text>
              </Box>
              <Box width={24} flexShrink={0} height={altura} backgroundColor={trilho}>
                <Box width={`${pct}%`} height={altura} backgroundColor={cor(pct)} />
              </Box>
              <Box flexShrink={0}>
                <Text color={cor(pct)} tabular wrap="truncate-end">{pct}% restante</Text>
              </Box>
              {quando !== '' && (
                <Box flexShrink={0}>
                  <Text dimColor wrap="truncate-end">· {quando}</Text>
                </Box>
              )}
            </Box>
          )
        })}
        {m.usd !== null && (
          <Text dimColor>Gasto nesta sessão (estimativa): {dolares(m.usd)}</Text>
        )}
      </Box>
    )
  })
}
