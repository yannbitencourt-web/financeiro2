/** Design: Livro-caixa Contemporâneo — teste de integração entre formulário, domínio e interface. */
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { financeDb } from "@/lib/financeDb";
import Home from "./Home";

describe("fluxo de lançamento financeiro", () => {
  beforeEach(() => {
    financeDb.resetForTests();
  });

  it("registra uma receita e atualiza os totais e o livro-caixa", async () => {
    const user = userEvent.setup();
    render(<Home />);

    await user.type(screen.getByLabelText("Descrição"), "Recebimento de contrato");
    await user.type(screen.getByLabelText("Valor"), "1500,25");
    await user.click(screen.getByRole("button", { name: "Registrar lançamento" }));

    expect(await screen.findByText("Recebimento de contrato")).toBeTruthy();
    expect(screen.getByTestId("saldo-total").textContent).toContain("R$ 1.500,25");
    expect(financeDb.getLedger()).toHaveLength(1);
    expect(financeDb.getLedger()[0].categoryName).toBeTruthy();
  });
});
