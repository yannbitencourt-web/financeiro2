# Direção de Design — Controle Financeiro

## Três abordagens consideradas

### 1. Livro-caixa Contemporâneo

**Muito Breve Introdução:** Um painel calmo e objetivo que empresta sinais visuais de livros-caixa e relatórios financeiros impressos. A intenção é tornar cada valor e cada vínculo entre registros fácil de auditar.

**Probabilidade:** 0,07

### 2. Terminal de Tesouraria

**Muito Breve Introdução:** Uma interpretação escura e densa dos terminais profissionais de mercado, enfatizando velocidade e contraste. A intenção é transmitir operação intensa e supervisão constante.

**Probabilidade:** 0,04

### 3. Arquivo Executivo

**Muito Breve Introdução:** Uma experiência editorial clara, com blocos de informação ordenados como um dossiê institucional. A intenção é privilegiar confiança, leitura e rastreabilidade.

**Probabilidade:** 0,09

## Abordagem escolhida: Livro-caixa Contemporâneo

### Movimento de design

**Modernismo editorial aplicado a sistemas administrativos**, combinando a precisão de um livro-razão com superfícies digitais discretas.

### Princípios centrais

1. **Auditabilidade visível:** totais, natureza dos lançamentos e categoria devem ser reconhecidos em poucos segundos.
2. **Estrutura antes de ornamento:** a hierarquia financeira determina a composição; decoração só é aceita quando reforça orientação.
3. **Ação controlada:** a criação de lançamentos é concentrada em um formulário curto, com validação explícita e confirmação imediata.
4. **Relações legíveis:** categorias funcionam como a tabela-mãe e lançamentos como a tabela-filha, evidenciando a chave de relacionamento.

### Filosofia de cor

O fundo usa **papel mineral claro** para reduzir fadiga e sugerir registros confiáveis. O azul-petróleo institui foco e estabilidade; o verde é reservado a receitas e resultados positivos; o vermelho-terra é reservado a despesas e erros. A cor nunca é a única portadora de significado: ícones e rótulos completam a interpretação.

### Paradigma de layout

Uma **coluna de caderno lateral** abriga a navegação e o estado de persistência. À direita, um trilho principal apresenta os indicadores em uma linha assimétrica, o formulário como uma faixa operacional e os lançamentos como uma página de livro-caixa. Em telas menores, essa estrutura se torna uma sequência vertical preservando as mesmas prioridades.

### Elementos de assinatura

1. A régua vertical azul-petróleo na lateral, evocando a encadernação de um livro financeiro.
2. O monograma geométrico de três barras ascendentes, usado como marca e favicon.
3. Filetes finos, números tabulares e cabeçalhos em caixa alta nas áreas de registro.

### Filosofia de interação

Interações comuns são diretas e silenciosas. O usuário recebe retorno no próprio contexto por meio de mensagens breves, estados de foco visíveis e atualização instantânea dos totais após cada gravação.

### Animação

Entradas de blocos usam somente opacidade e pequeno deslocamento vertical, com duração de 180–240 ms e curva `cubic-bezier(0.23, 1, 0.32, 1)`. Botões respondem no clique com escala de 0,97. Preferências de redução de movimento desativam animações não essenciais.

### Sistema tipográfico

**DM Sans** sustenta rótulos, campos e tabelas com alta legibilidade. **Fraunces** é aplicada apenas aos totais e títulos de seção, oferecendo autoridade editorial. Valores usam `font-variant-numeric: tabular-nums` para alinhamento consistente.

### Essência da marca

**Controle Financeiro é um livro-caixa digital para equipes que precisam registrar, relacionar e conferir movimentações com clareza operacional.**

Personalidade: **precisa, serena e responsável**.

### Voz da marca

Direta, factual e orientada à conferência; sem urgência artificial ou metáforas vagas.

Exemplos:

> “Registre a movimentação e confira seu efeito no saldo.”

> “A categoria organiza o lançamento e preserva a rastreabilidade.”

### Logotipo e marca

O símbolo é um **monograma abstrato de três barras ascendentes dentro de um quadrado de cantos discretos**, representando saldo, receita e despesa em equilíbrio. O nome aparece em DM Sans com espaçamento amplo, nunca em uma fonte padrão isolada.

### Cor de marca

**Azul Livro — `#0D4C5A`**.

## Style Decisions

- Tabelas e formulários devem assumir a aparência de páginas de livro-razão digital: filetes finos, colunas explícitas, numerais tabulares e hierarquia orientada à conferência.
- A relação categoria → lançamento deve recorrer a uma linguagem de chave e referência de modo consistente, para tornar a tabela-mãe e a tabela-filha perceptíveis além do texto.
- Imagens de apoio devem remeter a registro, auditoria, papel pautado, livro-caixa ou dossiê financeiro; não são usadas apenas como decoração.
