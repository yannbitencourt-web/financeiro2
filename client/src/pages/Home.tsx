/**
 * Design: Livro-caixa Contemporâneo — painel assimétrico com lateral de encadernação,
 * valores tabulares e ações concentradas para preservar a conferência financeira.
 */
import { FormEvent, useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight, BookOpen, CheckCircle2, Database, KeyRound, Landmark, Link2, Plus, ShieldCheck, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { FinanceCategory, TransactionType, TransactionWithCategory, financeDb, formatCurrency, parseAmountToCents } from "@/lib/financeDb";

const heroImage = "/manus-storage/controle-financeiro-ledger-hero_4557e908.jpg";
const registerImage = "/manus-storage/controle-financeiro-registro_ba579d87.jpg";
const logoImage = "/manus-storage/controle-financeiro-logo_326d3c53.png";

function today() {
  return new Date().toISOString().slice(0, 10);
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "short", year: "numeric" }).format(
    new Date(`${value}T12:00:00`),
  );
}

export default function Home() {
  const [categories, setCategories] = useState<FinanceCategory[]>([]);
  const [ledger, setLedger] = useState<TransactionWithCategory[]>([]);
  const [summary, setSummary] = useState(financeDb.getSummary());
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState<TransactionType>("income");
  const [categoryId, setCategoryId] = useState("");
  const [occurredOn, setOccurredOn] = useState(today());
  const [newCategory, setNewCategory] = useState("");

  const refresh = () => {
    const nextCategories = financeDb.getCategories();
    setCategories(nextCategories);
    setLedger(financeDb.getLedger());
    setSummary(financeDb.getSummary());
    setCategoryId((current) => (nextCategories.some((category) => category.id === current) ? current : (nextCategories[0]?.id ?? "")));
  };

  useEffect(() => {
    financeDb.ensureDefaultCategories();
    refresh();
  }, []);

  const submitTransaction = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      financeDb.createTransaction({
        description,
        amountCents: parseAmountToCents(amount),
        type,
        categoryId,
        occurredOn,
      });
      setDescription("");
      setAmount("");
      refresh();
      toast.success("Lançamento registrado e saldo atualizado.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível registrar o lançamento.");
    }
  };

  const submitCategory = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    try {
      const category = financeDb.createCategory(newCategory);
      setNewCategory("");
      refresh();
      setCategoryId(category.id);
      toast.success("Categoria incluída na base local.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Não foi possível criar a categoria.");
    }
  };

  const removeTransaction = (id: string) => {
    if (financeDb.deleteTransaction(id)) {
      refresh();
      toast.success("Lançamento removido do livro-caixa.");
    }
  };

  return (
    <div className="app-shell">
      <aside className="sidebar" aria-label="Navegação principal">
        <div className="sidebar-brand">
          <img className="brand-mark" src={logoImage} alt="Símbolo geométrico do Controle Financeiro" />
          <div>
            <p className="brand-name">CONTROLE</p>
            <p className="brand-name">FINANCEIRO</p>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Seções do sistema">
          <a className="nav-item active" href="#visao-geral"><Landmark size={18} /> Visão geral</a>
          <a className="nav-item" href="#novo-lancamento"><Plus size={18} /> Novo lançamento</a>
          <a className="nav-item" href="#livro-caixa"><BookOpen size={18} /> Livro-caixa</a>
        </nav>

        <div className="sidebar-foot" style={{ backgroundImage: `linear-gradient(180deg, rgba(13, 76, 90, 0.17), rgba(13, 76, 90, 0.87)), url(${registerImage})` }}>
          <Database size={18} />
          <p>Base local ativa</p>
          <span>{categories.length} categorias → {summary.transactionCount} lançamentos</span>
        </div>
      </aside>

      <main className="main-content">
        <section id="visao-geral" className="paper-hero" style={{ backgroundImage: `linear-gradient(90deg, rgba(246,243,236,0.98) 0%, rgba(246,243,236,0.93) 45%, rgba(246,243,236,0.28) 100%), url(${heroImage})` }}>
          <div className="hero-copy">
            <p className="section-kicker">Livro-caixa local · ciclo incremental</p>
            <h1>Registre. Relacione. <em>Confira.</em></h1>
            <p className="hero-description">Uma base simples para movimentações financeiras, com categorias relacionadas e cálculos em centavos.</p>
          </div>
          <div className="integrity-stamp"><ShieldCheck size={18} /><span>Registro local<br />verificado</span><small>REF · 01</small></div>
        </section>

        <section className="metric-grid" aria-label="Resumo financeiro">
          <article className="metric-card income-card">
            <div className="metric-symbol"><ArrowUpRight size={19} /></div>
            <p>Receitas</p>
            <strong>{formatCurrency(summary.incomeCents)}</strong>
          </article>
          <article className="metric-card expense-card">
            <div className="metric-symbol"><ArrowDownRight size={19} /></div>
            <p>Despesas</p>
            <strong>{formatCurrency(summary.expenseCents)}</strong>
          </article>
          <article className="metric-card balance-card" data-testid="saldo-total">
            <div className="metric-symbol"><CheckCircle2 size={19} /></div>
            <p>Saldo disponível</p>
            <strong>{formatCurrency(summary.balanceCents)}</strong>
          </article>
        </section>

        <section id="novo-lancamento" className="workbench">
          <div className="workbench-heading">
            <div>
              <p className="section-kicker">Operação</p>
              <h2>Novo lançamento</h2>
            </div>
            <p>Campos obrigatórios marcados pela validação da base.</p>
          </div>

          <div className="relation-ledger" aria-label="Relação entre categoria e lançamento">
            <span className="relation-node parent-node"><KeyRound size={14} /><b>CATEGORIA</b><small>tabela-mãe</small></span>
            <span className="relation-link"><Link2 size={15} /> chave de referência</span>
            <span className="relation-node child-node"><BookOpen size={14} /><b>LANÇAMENTO</b><small>tabela-filha</small></span>
          </div>

          <form className="transaction-form" onSubmit={submitTransaction}>
            <label className="field field-wide">
              <span>Descrição</span>
              <input className="form-input" aria-label="Descrição" value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Ex.: recebimento de contrato" />
            </label>
            <label className="field">
              <span>Valor</span>
              <input className="form-input" aria-label="Valor" value={amount} onChange={(event) => setAmount(event.target.value)} inputMode="decimal" placeholder="0,00" />
            </label>
            <label className="field">
              <span>Natureza</span>
              <select className="form-input" value={type} onChange={(event) => setType(event.target.value as TransactionType)}>
                <option value="income">Receita</option>
                <option value="expense">Despesa</option>
              </select>
            </label>
            <label className="field">
              <span>Categoria</span>
              <select className="form-input" value={categoryId} onChange={(event) => setCategoryId(event.target.value)}>
                {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
              </select>
            </label>
            <label className="field">
              <span>Data</span>
              <input className="form-input" type="date" value={occurredOn} onChange={(event) => setOccurredOn(event.target.value)} />
            </label>
            <button className="primary-action" type="submit"><Plus size={18} /> Registrar lançamento</button>
          </form>

          <form className="category-line" onSubmit={submitCategory}>
            <div><Database size={17} /><span><b>Categorias</b> são a tabela-mãe dos lançamentos.</span></div>
            <label className="sr-only" htmlFor="new-category">Nova categoria</label>
            <input id="new-category" className="mini-input" value={newCategory} onChange={(event) => setNewCategory(event.target.value)} placeholder="Nova categoria" />
            <button className="secondary-action" type="submit">Adicionar</button>
          </form>
        </section>

        <section id="livro-caixa" className="ledger-section">
          <div className="ledger-heading">
            <div><p className="section-kicker">Tabela filha</p><h2>Livro-caixa</h2></div>
            <span>{summary.transactionCount.toString().padStart(2, "0")} lançamento(s)</span>
          </div>

          <div className="ledger-wrap">
            <table className="ledger-table">
              <thead><tr><th>Data</th><th>Descrição</th><th>Categoria</th><th>Natureza</th><th className="amount-cell">Valor</th><th><span className="sr-only">Ações</span></th></tr></thead>
              <tbody>
                {ledger.length === 0 ? (
                  <tr><td colSpan={6} className="empty-ledger"><BookOpen size={22} /><span>Nenhum lançamento registrado. Use o formulário acima para iniciar o livro-caixa.</span></td></tr>
                ) : ledger.map((transaction) => (
                  <tr key={transaction.id}>
                    <td>{formatDate(transaction.occurredOn)}</td>
                    <td className="transaction-description">{transaction.description}</td>
                    <td><span className="category-badge">{transaction.categoryName}</span></td>
                    <td><span className={`type-label ${transaction.type}`}>{transaction.type === "income" ? "Receita" : "Despesa"}</span></td>
                    <td className={`amount-cell transaction-amount ${transaction.type}`}>{transaction.type === "income" ? "+" : "−"} {formatCurrency(transaction.amountCents)}</td>
                    <td><button className="delete-action" type="button" aria-label={`Excluir ${transaction.description}`} onClick={() => removeTransaction(transaction.id)}><Trash2 size={16} /></button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
