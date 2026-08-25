/** Design: Livro-caixa Contemporâneo — testes unitários das regras que protegem os cálculos. */
import { beforeEach, describe, expect, it } from "vitest";
import { financeDb, formatCurrency, parseAmountToCents } from "./financeDb";

describe("camada financeira no LocalStorage", () => {
  beforeEach(() => {
    financeDb.resetForTests();
  });

  it("converte valores brasileiros em centavos, evitando erro de ponto flutuante", () => {
    expect(parseAmountToCents("1.250,40")).toBe(125040);
    expect(parseAmountToCents("0,10") + parseAmountToCents("0,20")).toBe(30);
    expect(formatCurrency(125040)).toBe("R$ 1.250,40");
  });

  it("impede lançar movimentação ligada a uma categoria inexistente", () => {
    expect(() =>
      financeDb.createTransaction({
        description: "Pagamento sem chave estrangeira",
        amountCents: 2500,
        type: "expense",
        categoryId: "cat_inexistente",
        occurredOn: "2026-08-25",
      }),
    ).toThrow("A categoria informada não existe.");
  });

  it("calcula saldo com inteiros após relacionar categorias e lançamentos", () => {
    const operations = financeDb.createCategory("Operações");
    const applications = financeDb.createCategory("Aplicações");

    financeDb.createTransaction({
      description: "Recebimento contratual",
      amountCents: 100050,
      type: "income",
      categoryId: operations.id,
      occurredOn: "2026-08-25",
    });
    financeDb.createTransaction({
      description: "Aplicação de curto prazo",
      amountCents: 30025,
      type: "expense",
      categoryId: applications.id,
      occurredOn: "2026-08-25",
    });

    expect(financeDb.getSummary()).toMatchObject({
      incomeCents: 100050,
      expenseCents: 30025,
      balanceCents: 70025,
      transactionCount: 2,
    });
    expect(financeDb.getLedger()[0].categoryName).toBe("Operações");
  });
});
