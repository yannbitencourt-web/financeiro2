# Relatório de Testes — Controle Financeiro

| Informação | Detalhe |
|---|---|
| Sistema testado | Controle Financeiro |
| Tester | **Yann** |
| Data | 25 de agosto de 2026 |
| Resultado final | **Testes aprovados** |

## Objetivo

O site foi testado para verificar se ele registra receitas e despesas corretamente, atualiza o saldo e mantém a relação entre **categorias** e **lançamentos** no LocalStorage.

No site, cada lançamento precisa ter uma categoria válida. Os valores são guardados em centavos para evitar erros de cálculo com números decimais.

## Testes realizados

| Tipo de teste | O que foi testado | Resultado |
|---|---|---|
| Teste unitário | Conversão de valores como `1.250,40` para centavos. | Aprovado. O valor foi convertido corretamente. |
| Teste unitário | Soma de valores pequenos, como `0,10 + 0,20`. | Aprovado. A soma foi `0,30`, sem erro de arredondamento. |
| Teste unitário | Criação de lançamento com categoria inexistente. | Aprovado. O site bloqueou o lançamento e mostrou erro. |
| Teste unitário | Cálculo de receitas, despesas e saldo. | Aprovado. Os totais foram calculados corretamente. |
| Teste de integração | Preenchimento do formulário e gravação de uma receita. | Aprovado. O lançamento foi salvo no LocalStorage e apareceu no livro-caixa. |
| Teste de integração | Atualização dos cartões de Receitas, Despesas e Saldo após registrar um lançamento. | Aprovado. Os valores foram atualizados na tela. |
| Teste de sistema | Uso completo do site no navegador. | Aprovado. O fluxo funcionou do preenchimento até a exibição do lançamento na tabela. |

## Teste de sistema feito no navegador

O seguinte teste foi realizado diretamente no site:

| Passo | Ação executada | Resultado observado |
|---|---|---|
| 1 | Abrir o site. | O painel carregou com 3 categorias padrão. |
| 2 | Informar a descrição `Recebimento de contrato`. | O campo aceitou o texto. |
| 3 | Informar o valor `1500,25`. | O campo aceitou o valor. |
| 4 | Clicar em **Registrar lançamento**. | O site mostrou a mensagem de sucesso. |
| 5 | Conferir os indicadores. | Receitas e Saldo foram atualizados para **R$ 1.500,25**. |
| 6 | Conferir o livro-caixa. | O lançamento apareceu na tabela com a categoria relacionada. |

## Resultado técnico

Foram executados **4 testes automatizados**. Todos foram aprovados. Também foram feitas a verificação de tipos do código e a compilação do projeto, sem erros.

```text
Test Files: 2 aprovados
Tests: 4 aprovados
Verificação de tipos: sem erros
Compilação do site: concluída
```

## Conclusão

Os testes mostram que o site funciona corretamente para o escopo criado. Ele permite cadastrar receitas e despesas, relacionar cada lançamento a uma categoria, calcular o saldo e mostrar os dados no livro-caixa.

Como o sistema usa LocalStorage, os dados ficam apenas no navegador utilizado. Para uma instituição de grande porte, o próximo passo seria usar um banco de dados relacional real, com login, controle de acesso e histórico de alterações.
