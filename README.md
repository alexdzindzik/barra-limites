# barra-limites

Um mod para o Claude Code que deixa o consumo à vista, sem precisar abrir as configurações.

Acima da caixa de texto ele mostra:

- o limite de 5 horas e o limite semanal, cada um com uma barra, o percentual restante e quando renova;
- o gasto estimado da sessão em dólares.

A barra fica verde acima de 50% restante, amarela acima de 20% e vermelha abaixo disso. O mesmo resumo aparece em uma linha na linha de status.

O gasto é uma estimativa calculada pelo próprio Claude Code, não a cobrança. Em uma assinatura, o uso dentro do plano não é cobrado em dólares.

Os limites só aparecem depois da primeira resposta do modelo na sessão, e apenas em contas com assinatura.

## Instalação

No prompt de uma sessão do Claude Code no terminal:

```
/plugin install barra-limites --marketplace alexdzindzik/barra-limites
```

Responda `y` para adicionar o marketplace e depois escolha o escopo (o de usuário vale para todas as sessões).

Pelo shell:

```
claude plugin install barra-limites --marketplace alexdzindzik/barra-limites
```

No aplicativo de desktop, onde `/plugin` não roda: clique em + ao lado da caixa de texto, depois em Plugins, Add marketplace com `alexdzindzik/barra-limites`, e então Add plugin.

Nas sessões na nuvem e nos projetos do claude.ai, o plugin não vem do repositório: essas sessões não adicionam marketplaces listados em um repositório. Adicione-o à sua conta:

1. Abra [claude.ai/customize/plugins](https://claude.ai/customize/plugins).
2. Adicione o marketplace `alexdzindzik/barra-limites`.
3. Instale o plugin `barra-limites`.
4. Comece uma sessão ou conversa nova no projeto. O plugin carrega quando ela começa.

## Uso

O mod funciona sozinho depois de instalado. O comando `/barra-limites` esconde ou mostra a barra.
