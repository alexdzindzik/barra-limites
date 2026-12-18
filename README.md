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

## Uso

O mod funciona sozinho depois de instalado. O comando `/barra-limites` esconde ou mostra a barra.
