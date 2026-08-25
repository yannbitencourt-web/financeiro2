/**
 * Design: Livro-caixa Contemporâneo — regras determinísticas e rastreáveis.
 * A camada simula duas tabelas relacionais no LocalStorage: categorias (mãe)
 * e lançamentos (filha), ligados por `categoryId` e validados antes da gravação.
 */

export type TransactionType = "income" | "expense";

export interface FinanceCategory {
  id: string;
  name: string;
  createdAt: string;
}

export interface FinanceTransaction {
  id: string;
  description: string;
  amountCents: number;
  type: TransactionType;
  categoryId: string;
  occurredOn: string;
  createdAt: string;
}

export interface TransactionWithCategory extends FinanceTransaction {
  categoryName: string;
}

const CATEGORY_KEY = "controle_financeiro_categorias_v1";
const TRANSACTION_KEY = "controle_financeiro_lancamentos_v1";

const defaultCategories = ["Operações", "Fornecedores", "Aplicações"];

function makeId(prefix: string) {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

function now() {
  return new Date().toISOString();
}

function readCollection<T>(key: string): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    const collection = raw ? JSON.parse(raw) : [];
    return Array.isArray(collection) ? collection : [];
  } catch {
    return [];
  }
}

function saveCollection<T>(key: string, values: T[]) {
  window.localStorage.setItem(key, JSON.stringify(values));
}

function assertNonEmpty(value: string, field: string) {
  if (!value.trim()) throw new Error(`${field} é obrigatório.`);
}

export function parseAmountToCents(value: string) {
  const raw = value.trim();
  if (!raw) return 0;

  const normalized = raw.includes(",")
    ? raw.replace(/\./g, "").replace(",", ".")
    : raw;
  const numberValue = Number(normalized);

  if (!Number.isFinite(numberValue)) return NaN;
  return Math.round(numberValue * 100);
}

export function formatCurrency(amountCents: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(amountCents / 100);
}

export const financeDb = {
  ensureDefaultCategories() {
    if (this.getCategories().length === 0) {
      defaultCategories.forEach((name) => this.createCategory(name));
    }
  },

  getCategories() {
    return readCollection<FinanceCategory>(CATEGORY_KEY).sort((a, b) =>
      a.name.localeCompare(b.name, "pt-BR"),
    );
  },

  createCategory(name: string) {
    assertNonEmpty(name, "Categoria");
    const normalizedName = name.trim();
    const categories = this.getCategories();

    if (categories.some((category) => category.name.toLocaleLowerCase("pt-BR") === normalizedName.toLocaleLowerCase("pt-BR"))) {
      throw new Error("Já existe uma categoria com este nome.");
    }

    const category: FinanceCategory = { id: makeId("cat"), name: normalizedName, createdAt: now() };
    saveCollection(CATEGORY_KEY, [...categories, category]);
    return category;
  },

  getTransactions() {
    return readCollection<FinanceTransaction>(TRANSACTION_KEY).sort((a, b) =>
      b.occurredOn.localeCompare(a.occurredOn) || b.createdAt.localeCompare(a.createdAt),
    );
  },

  createTransaction(input: Omit<FinanceTransaction, "id" | "createdAt">) {
    assertNonEmpty(input.description, "Descrição");
    assertNonEmpty(input.categoryId, "Categoria");

    if (!Number.isInteger(input.amountCents) || input.amountCents <= 0) {
      throw new Error("Informe um valor maior que zero.");
    }
    if (input.type !== "income" && input.type !== "expense") {
      throw new Error("Tipo de lançamento inválido.");
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(input.occurredOn)) {
      throw new Error("Data do lançamento inválida.");
    }
    if (!this.getCategories().some((category) => category.id === input.categoryId)) {
      throw new Error("A categoria informada não existe.");
    }

    const transaction: FinanceTransaction = {
      ...input,
      id: makeId("lan"),
      description: input.description.trim(),
      createdAt: now(),
    };
    saveCollection(TRANSACTION_KEY, [...this.getTransactions(), transaction]);
    return transaction;
  },

  deleteTransaction(id: string) {
    const transactions = this.getTransactions();
    const filtered = transactions.filter((transaction) => transaction.id !== id);
    if (filtered.length === transactions.length) return false;
    saveCollection(TRANSACTION_KEY, filtered);
    return true;
  },

  getLedger(): TransactionWithCategory[] {
    const categories = this.getCategories();
    const categoryMap = new Map(categories.map((category) => [category.id, category.name]));
    return this.getTransactions()
      .filter((transaction) => categoryMap.has(transaction.categoryId))
      .map((transaction) => ({
        ...transaction,
        categoryName: categoryMap.get(transaction.categoryId) as string,
      }));
  },

  getSummary() {
    const transactions = this.getTransactions();
    const incomeCents = transactions
      .filter((transaction) => transaction.type === "income")
      .reduce((total, transaction) => total + transaction.amountCents, 0);
    const expenseCents = transactions
      .filter((transaction) => transaction.type === "expense")
      .reduce((total, transaction) => total + transaction.amountCents, 0);

    return {
      incomeCents,
      expenseCents,
      balanceCents: incomeCents - expenseCents,
      transactionCount: transactions.length,
    };
  },

  resetForTests() {
    window.localStorage.removeItem(CATEGORY_KEY);
    window.localStorage.removeItem(TRANSACTION_KEY);
  },
};
