```javascript
const questionsData = [
  {
    "id": 301,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Contabilidade Geral",
    "enunciado": "A Cia. Varejista possuía em seu estoque 100 unidades de uma mercadoria avaliada ao custo unitário de R$ 500,00. No encerramento do exercício, em virtude da queda de preços no mercado, constatou-se que o preço estimado de venda no curso normal dos negócios era de R$ 480,00 por unidade, incorrendo a entidade em custos estimados de venda de R$ 30,00 por unidade. Com base na NBC TG 16 (R2) – Estoques, qual o valor total da provisão para perdas (ajuste ao valor realizável líquido) a ser reconhecida no resultado do período?",
    "alternativas": {
      "A": "R$ 2.000,00",
      "B": "R$ 3.000,00",
      "C": "R$ 5.000,00",
      "D": "Nenhum ajuste, pois o preço de venda é próximo ao custo."
    },
    "correta": "C",
    "explicacao": "1. Valor Realizável Líquido (VRL) = Preço estimado de venda (R$ 480) - Despesas de venda (R$ 30) = R$ 450,00 por unidade.\n2. Custo original = R$ 500,00.\n3. Perda por unidade = Custo (R$ 500) - VRL (R$ 450) = R$ 50,00 por unidade.\n4. Perda total para 100 unidades = 100 x R$ 50,00 = R$ 5.000,00."
  },
  {
    "id": 302,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Teoria da Contabilidade",
    "enunciado": "Segundo a NBC TG Estrutura Conceitual (CPC 00 R2), as características qualitativas fundamentais da informação contábil-financeira útil são:",
    "alternativas": {
      "A": "Comparabilidade e Compreensibilidade.",
      "B": "Relevância e Representação Fidedigna.",
      "C": "Tempestividade e Verificabilidade.",
      "D": "Materialidade e Prudência."
    },
    "correta": "B",
    "explicacao": "O CPC 00 (R2) divide as características em:\n- Fundamentais: Relevância e Representação Fidedigna.\n- De melhoria: Comparabilidade, Verificabilidade, Tempestividade e Compreensibilidade."
  },
  {
    "id": 303,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Contabilidade Geral",
    "enunciado": "A Comercial Delta apresentou as seguintes informações em determinado período contábil:\n- Receita Bruta de Vendas: R$ 300.000,00\n- ICMS sobre Vendas: R$ 54.000,00\n- Devoluções de Vendas: R$ 16.000,00\n- Despesas Comerciais e Administrativas: R$ 35.000,00\n- Custo das Mercadorias Vendidas (CMV): R$ 110.000,00\n\nCom base nessas informações, o Lucro Bruto apurado na Demonstração do Resultado do Exercício (DRE) foi de:",
    "alternativas": {
      "A": "R$ 120.000,00",
      "B": "R$ 136.000,00",
      "C": "R$ 85.000,00",
      "D": "R$ 190.000,00"
    },
    "correta": "A",
    "explicacao": "1. Receita Líquida = Receita Bruta (300.000) - ICMS (54.000) - Devoluções (16.000) = R$ 230.000,00.\n2. Lucro Bruto = Receita Líquida (230.000) - CMV (110.000) = R$ 120.000,00.\n*Nota: Despesas comerciais e administrativas só entram após a apuração do Lucro Bruto."
  },
  {
    "id": 304,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Contabilidade Geral",
    "enunciado": "Conforme a NBC TG 27 (R4) – Ativo Imobilizado, como devem ser tratados contabilmente os gastos correntes com manutenção e reparos periódicos de bens do imobilizado, efetuados para manter o potencial operacional dos bens?",
    "alternativas": {
      "A": "Devem ser incorporados ao custo do ativo e depreciados pela vida útil restante.",
      "B": "Devem ser reconhecidos diretamente no resultado como despesa do período à medida que incorridos.",
      "C": "Devem ser deduzidos da conta de depreciação acumulada.",
      "D": "Devem ser registrados no patrimônio líquido como outros resultados abrangentes."
    },
    "correta": "B",
    "explicacao": "A NBC TG 27 estabelece que os custos da manutenção periódica diária (pequenos reparos, lubrificação, substituição de peças de desgaste rápido) são reconhecidos no resultado do período como despesa."
  },
  {
    "id": 305,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Contabilidade de Custos",
    "enunciado": "Uma indústria comercializa um único produto por R$ 80,00 a unidade. Seus custos e despesas variáveis totalizam R$ 50,00 por unidade vendida. Os custos e despesas fixos anuais da empresa somam R$ 240.000,00. Qual é a quantidade que deve ser vendida anualmente para atingir o Ponto de Equilíbrio Contábil (PEC)?",
    "alternativas": {
      "A": "3.000 unidades",
      "B": "4.800 unidades",
      "C": "8.000 unidades",
      "D": "12.000 unidades"
    },
    "correta": "C",
    "explicacao": "1. Margem de Contribuição Unitária (MCU) = Preço de Venda (80) - Custos/Despesas Variáveis (50) = R$ 30,00 por unidade.\n2. Ponto de Equilíbrio Contábil = Custos e Despesas Fixos / MCU = R$ 240.000 / 30 = 8.000 unidades."
  },
  {
    "id": 306,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Contabilidade de Custos",
    "enunciado": "A respeito dos métodos de custeio, assinale a alternativa que descreve corretamente uma característica do Custeio por Absorção:",
    "alternativas": {
      "A": "Apenas os custos variáveis são apropriados aos produtos; os custos fixos vão diretamente para o resultado.",
      "B": "É o método aceito pela legislação fiscal brasileira e pelas normas de contabilidade societária para elaboração de demonstrações de uso externo.",
      "C": "Não exige rateios dos custos indiretos de fabricação.",
      "D": "Considera as despesas operacionais administrativas como componentes do custo dos estoques."
    },
    "correta": "B",
    "explicacao": "O Custeio por Absorção apropria todos os custos de produção (fixos e variáveis) aos estoques e é o único admitido pelo Regulamento do Imposto de Renda (RIR) e pelo CPC 16 para relatórios societários."
  },
  {
    "id": 307,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Contabilidade de Custos",
    "enunciado": "Determinado centro de produção apresentou os seguintes dados no mês:\n- 1.000 unidades foram totalmente acabadas e transferidas.\n- 500 unidades ficaram em elaboração no final do mês, com grau de conclusão de 40% em relação aos custos de conversão.\nQual é o equivalente de produção em termos de unidades acabadas para os custos de conversão no período?",
    "alternativas": {
      "A": "1.200 unidades",
      "B": "1.500 unidades",
      "C": "1.000 unidades",
      "D": "1.400 unidades"
    },
    "correta": "A",
    "explicacao": "Equivalente de Produção = Unidades acabadas + (Unidades em elaboração x % de conclusão).\nEquivalente = 1.000 + (500 x 40%) = 1.000 + 200 = 1.200 unidades."
  },
  {
    "id": 308,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Controladoria e Análise",
    "enunciado": "A Cia. Beta apresentou os seguintes saldos em seu balanço patrimonial:\n- Ativo Circulante: R$ 180.000,00 (sendo R$ 60.000,00 em Estoques e R$ 10.000,00 em Despesas Pagas Antecipadamente)\n- Passivo Circulante: R$ 100.000,00\nO Índice de Liquidez Seca da empresa é:",
    "alternativas": {
      "A": "1,80",
      "B": "1,20",
      "C": "1,10",
      "D": "0,70"
    },
    "correta": "C",
    "explicacao": "Liquidez Seca = (Ativo Circulante - Estoques - Despesas Antecipadas) / Passivo Circulante.\nLiquidez Seca = (180.000 - 60.000 - 10.000) / 100.000 = 110.000 / 100.000 = 1,10."
  },
  {
    "id": 309,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Contabilidade Geral",
    "enunciado": "De acordo com a NBC TG 25 (R2) – Provisões, Passivos Contingentes e Ativos Contingentes, quando a obrigação decorrente de evento passado apresentar probabilidade de saída de recursos categorizada como 'POSSÍVEL' (e não provável), a entidade deverá:",
    "alternativas": {
      "A": "Reconhecer uma Provisão no Passivo e divulgar em notas explicativas.",
      "B": "Apenas divulgar em notas explicativas, sem reconhecimento de provisão no balanço.",
      "C": "Não reconhecer e não divulgar, em virtude da ausência de liquidez.",
      "D": "Constituir reserva de contingência no Patrimônio Líquido."
    },
    "correta": "B",
    "explicacao": "Regra fundamental do CPC 25:\n- Saída Provável: Reconhece no Passivo (Provisão) + Divulga em notas.\n- Saída Possível: Apenas divulga em notas explicativas (Passivo Contingente).\n- Saída Remota: Nem reconhece, nem divulga."
  },
  {
    "id": 310,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Auditoria Contábil",
    "enunciado": "Quando o auditor independente obtém evidência de auditoria apropriada e suficiente e conclui que as distorções, individualmente ou em conjunto, são RELEVANTES e GENERALIZADAS para as demonstrações contábeis como um todo, ele deve emitir uma:",
    "alternativas": {
      "A": "Opinião com ressalva.",
      "B": "Opinião adversa.",
      "C": "Abstenção de opinião.",
      "D": "Opinião não modificada com parágrafo de ênfase."
    },
    "correta": "B",
    "explicacao": "Conforme a NBC TA 705:\n- Relevante, mas NÃO generalizada = Opinião com Ressalva.\n- Relevante E generalizada (com evidência comprovando distorção) = Opinião Adversa.\n- Relevante E generalizada (por incapacidade de obter evidência) = Abstenção de Opinião."
  },
  {
    "id": 311,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Auditoria Contábil",
    "enunciado": "Segundo a NBC TA 500 (Evidência de Auditoria), no que se refere à confiabilidade das evidências, é correto afirmar que:",
    "alternativas": {
      "A": "Evidências obtidas na forma de cópias ou digitalizações são consideradas tão confiáveis quanto os documentos originais.",
      "B": "A evidência de auditoria é mais confiável quando obtida a partir de fontes independentes externas à entidade.",
      "C": "Evidências verbais obtidas da diretoria têm o mesmo nível de confiabilidade probatória de evidências documentais escritas.",
      "D": "A confiabilidade da evidência independe dos controles internos mantidos pela administração."
    },
    "correta": "B",
    "explicacao": "Diretriz clara da NBC TA 500: evidências obtidas de fontes externas e independentes (como circularização de bancos e fornecedores) são inerentemente mais confiáveis do que as geradas internamente."
  },
  {
    "id": 312,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Perícia Contábil",
    "enunciado": "Conforme a NBC TP 01 (R1) – Perícia Contábil, a constatação da veracidade e do estado físico de coisas ou fatos materiais que independem de documentos é denominada procedimento pericial de:",
    "alternativas": {
      "A": "Vistoria.",
      "B": "Indagação.",
      "C": "Arbitramento.",
      "D": "Mensuração."
    },
    "correta": "A",
    "explicacao": "Segundo a NBC TP 01 (item Procedimentos Periciais):\n- Vistoria: verificação e constatação da situação física de coisas ou fatos materiais.\n- Arbitramento: determinação de valores por critérios técnicos quando faltam dados comprobatórios."
  },
  {
    "id": 313,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Ética Profissional",
    "enunciado": "Nos termos da NBC PG 01 – Código de Ética Profissional do Contador, na fixação de seus honorários profissionais, o contador NÃO deve considerar como critério:",
    "alternativas": {
      "A": "A relevância, o vulto, a complexidade e a dificuldade do trabalho a executar.",
      "B": "O tempo necessário para a realização do trabalho.",
      "C": "A retenção coercitiva dos livros contábeis do cliente como garantia prévia de recebimento.",
      "D": "A peculiaridade de tratar-se de cliente eventual, habitual ou permanente."
    },
    "correta": "C",
    "explicacao": "É expressamente vedado ao profissional reter livros ou documentos de clientes como meio coercitivo para cobrar honorários em atraso. Isso constitui infração disciplinar gravíssima."
  },
  {
    "id": 314,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Ética Profissional",
    "enunciado": "Segundo a NBC PG 100 (R1), quando um membro da equipe de auditoria ou perícia possui interesses financeiros diretos na entidade cliente, configura-se tipicamente uma:",
    "alternativas": {
      "A": "Ameaça de intimidação.",
      "B": "Ameaça de autorrevisão.",
      "C": "Ameaça de interesse próprio.",
      "D": "Ameaça de defesa de interesses do cliente."
    },
    "correta": "C",
    "explicacao": "A ameaça de interesse próprio ocorre quando um interesse financeiro ou outro interesse qualquer influencia de forma inadequada o julgamento ou o comportamento do profissional da contabilidade."
  },
  {
    "id": 315,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Contabilidade Pública",
    "enunciado": "No âmbito da Contabilidade Aplicada ao Setor Público (CASP) e da Lei nº 4.320/64, as despesas legalmente empenhadas, mas não pagas até o dia 31 de dezembro de cada exercício financeiro, são denominadas:",
    "alternativas": {
      "A": "Dívida Fundada Consolidada.",
      "B": "Despesas de Exercícios Anteriores (DEA).",
      "C": "Restos a Pagar.",
      "D": "Suprimentos de Fundos."
    },
    "correta": "C",
    "explicacao": "Restos a Pagar são todas as despesas empenhadas e não pagas até o encerramento do exercício (31 de dezembro), distinguindo-se entre processados (liquidados) e não processados (pendentes de liquidação)."
  },
  {
    "id": 316,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Contabilidade Pública",
    "enunciado": "Na contabilidade pública patrimonial, a ocorrência do fato gerador do Imposto sobre a Propriedade Predial e Territorial Urbana (IPTU) no município, antes do seu recebimento em caixa, gera no ente público uma:",
    "alternativas": {
      "A": "Variação Patrimonial Aumentativa (VPA), em respeito ao regime de competência.",
      "B": "Variação Patrimonial Diminutiva (VPD), em virtude do risco de inadimplência.",
      "C": "Mutação passiva independente da execução orçamentária.",
      "D": "Receita orçamentária corrente já arrecadada pelo regime de caixa."
    },
    "correta": "A",
    "explicacao": "Pelo enfoque patrimonial (regime de competência), o lançamento do IPTU representa um direito a receber (ativo) em contrapartida a uma Variação Patrimonial Aumentativa (VPA), antes mesmo da entrada financeira dos recursos."
  },
  {
    "id": 317,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Legislação Aplicada",
    "enunciado": "De acordo com a Lei das Sociedades por Ações (Lei nº 6.404/76, art. 193), do lucro líquido do exercício, 5% serão aplicados, antes de qualquer outra destinação, na constituição da Reserva Legal. Essa reserva deixará de ser obrigatória quando atingir qual limite?",
    "alternativas": {
      "A": "10% do Capital Social.",
      "B": "20% do Capital Social.",
      "C": "50% do Patrimônio Líquido.",
      "D": "100% do Capital Social Realizado."
    },
    "correta": "B",
    "explicacao": "Segundo a Lei 6.404/76 (art. 193): A reserva legal deixará de ser obrigatória quando atingir 20% do capital social. (Há também o limite facultativo quando o saldo somado às reservas de capital atingir 30%)."
  },
  {
    "id": 318,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Legislação Aplicada",
    "enunciado": "Uma empresa comercial tributada pelo Lucro Real adquire mercadorias para revenda por R$ 10.000,00, com destaque de R$ 1.200,00 de ICMS na nota fiscal. Sujeita ao regime não cumulativo de PIS (1,65%) e COFINS (7,6%), qual o valor que a empresa deve registrar na conta de Estoques?",
    "alternativas": {
      "A": "R$ 10.000,00",
      "B": "R$ 8.800,00",
      "C": "R$ 7.875,00",
      "D": "R$ 9.075,00"
    },
    "correta": "C",
    "explicacao": "No regime não cumulativo, os tributos recuperáveis não integram o custo de aquisição do estoque.\n- Valor total da compra: R$ 10.000,00\n- ICMS a recuperar: R$ 1.200,00\n- PIS a recuperar (1,65%): R$ 165,00\n- COFINS a recuperar (7,6%): R$ 760,00\nTotal de créditos recuperáveis = 1.200 + 165 + 760 = R$ 2.125,00.\nCusto do Estoque = 10.000 - 2.125 = R$ 7.875,00."
  },
  {
    "id": 319,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Matemática Financeira",
    "enunciado": "Um investidor aplicou o capital de R$ 20.000,00 em um fundo a uma taxa de juros compostos de 10% ao ano. Ao término de 2 anos, qual será o montante acumulado e o total de juros obtidos, respectivamente?",
    "alternativas": {
      "A": "R$ 24.000,00 e R$ 4.000,00",
      "B": "R$ 24.200,00 e R$ 4.200,00",
      "C": "R$ 22.000,00 e R$ 2.000,00",
      "D": "R$ 25.000,00 e R$ 5.000,00"
    },
    "correta": "B",
    "explicacao": "Montante = Capital x (1 + i)^n\nAno 1: R$ 20.000 x 1,10 = R$ 22.000,00\nAno 2: R$ 22.000 x 1,10 = R$ 24.200,00\nJuros = Montante (24.200) - Capital (20.000) = R$ 4.200,00."
  },
  {
    "id": 320,
    "tipo": "Inédita",
    "origem": "Inédita - Simulado CFC",
    "disciplina": "Contabilidade Geral",
    "enunciado": "Assinale a alternativa que apresenta apenas fatos contábeis classificados como PERMUTATIVOS (que não alteram o valor total do Patrimônio Líquido):",
    "alternativas": {
      "A": "Pagamento de duplicata em dinheiro e reconhecimento de despesa de aluguel do mês.",
      "B": "Compra de mercadorias a prazo e recebimento de duplicatas de clientes em conta corrente bancária.",
      "C": "Venda de mercadorias com lucro e pagamento de salários a funcionários.",
      "D": "Apropriação de receitas de juros e contratação de seguro com pagamento à vista."
    },
    "correta": "B",
    "explicacao": "Fatos permutativos (ou qualitativos) apenas trocam a composição patrimonial sem alterar o PL.\n- Compra a prazo (+ Ativo Estoque / + Passivo Fornecedor)\n- Recebimento de clientes (+ Ativo Banco / - Ativo Clientes)\nAmbos não afetam o resultado e nem o PL."
  },
  {
    "id": 1,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Língua Portuguesa Aplicada",
    "enunciado": "Quando escrevemos, devemos procurar ser claros e uma das maneiras de conseguir clareza é produzir frases na ordem direta, ou seja, sujeito + verbo + complementos + adjuntos.\nAssinale a frase em que isso foi feito.",
    "alternativas": {
      "A": "Reservaremos nossas passagens para depois de amanhã.",
      "B": "As passeatas, quando repletas, indicam algum anseio popular.",
      "C": "No final do mês compraremos novos móveis para a sala.",
      "D": "Os turistas, apesar da insegurança, gostam da cidade."
    },
    "correta": "A",
    "explicacao": "A ordem canônica/direta é Sujeito + Verbo + Complemento + Adjunto. Na alternativa A, temos: Sujeito desinencial (Nós) + Verbo (Reservaremos) + Objeto Direto (nossas passagens) + Adjunto adverbial de tempo (para depois de amanhã), sem nenhuma intercalação ou inversão. Nas demais opções há termos deslocados entre vírgulas ou antepostos."
  },
  {
    "id": 2,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Língua Portuguesa Aplicada",
    "enunciado": "Assinale o pensamento que mostra oposição de termos.",
    "alternativas": {
      "A": "As pessoas a quem servimos de apoio é que nos dão firmeza na vida.",
      "B": "Podemos pretender ser o que queiramos; mas não é lícito fingir que somos o que não somos.",
      "C": "Somos criaturas tão instáveis que acabamos vivendo os sentimentos que fingimos.",
      "D": "A flor não nasceu para decorar uma casa, embora o morador pense o contrário."
    },
    "correta": "B",
    "explicacao": "A oposição nítida de termos (antítese) ocorre no trecho final da letra B: 'somos' versus 'não somos'."
  },
  {
    "id": 3,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Matemática Financeira",
    "enunciado": "Em relação a fundamentos de matemática financeira, avalie as afirmativas a seguir.\n\nI. O conceito de taxas proporcionais está interligado ao regime de juros compostos, ao passo que o conceito de taxas equivalentes está interligado ao regime de juros simples.\nII. Se a inflação do período analisado foi menor que zero, então a taxa real será maior que a taxa nominal.\nIII. Em uma mesma aplicação, se o período de capitalização for menor que uma unidade, o montante no regime de juros simples será maior que o montante no regime de juros compostos.\n\nEstá correto o que se afirma em:",
    "alternativas": {
      "A": "I, apenas.",
      "B": "II e III, apenas.",
      "C": "I e II, apenas.",
      "D": "I, II e III."
    },
    "correta": "B",
    "explicacao": "I. Incorreto: Taxas proporcionais aplicam-se a juros simples; taxas equivalentes aplicam-se a juros compostos.\nII. Correto: Pela fórmula de Fisher (1 + taxa real) = (1 + taxa nominal) / (1 + inflação). Com inflação negativa (deflação), o denominador fica menor que 1, elevando a taxa real acima da nominal.\nIII. Correto: Para prazos fracionários menores que um período inteiro (0 < n < 1), o crescimento linear (juros simples) fica graficamente acima da curva exponencial (juros compostos)."
  },
  {
    "id": 4,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Noções de Estatística",
    "enunciado": "Em relação a conceitos básicos de estatística, avalie se as afirmativas a seguir são falsas (F) ou verdadeiras (V):\n\n( ) A moda é uma medida de tendência central que apresenta a possibilidade de ser aplicada às variáveis qualitativas.\n( ) São exemplos de medida de dispersão a variância e o desvio-padrão, sendo a variância obtida pela raiz quadrada do desvio padrão.\n( ) A média apresenta, em relação à mediana, a vantagem de não sofrer influência de valores extremos (outliers).\n( ) Se uma variável é representada por números, ela será, necessariamente, uma variável quantitativa.\n\nAs afirmativas são, respectivamente:",
    "alternativas": {
      "A": "F – F – V – V.",
      "B": "F – V – F – V.",
      "C": "V – F – V – F.",
      "D": "V – F – F – F."
    },
    "correta": "D",
    "explicacao": "1. Verdadeiro: A moda é o valor mais frequente e pode ser apurada para atributos qualitativos (ex: cor mais vendida).\n2. Falso: O desvio-padrão é que é a raiz quadrada da variância (e não o inverso).\n3. Falso: A média sofre forte influência de outliers; quem não sofre é a mediana.\n4. Falso: Números podem representar variáveis qualitativas nominais (ex: CEP, telefone, código de produto)."
  },
  {
    "id": 5,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Noções de Direito",
    "enunciado": "João recebeu comunicação da associação de moradores do Bairro Alfa informando que ele se encontrava em débito com as respectivas mensalidades desde a criação da associação, o que ocorrera dois anos antes. Ao comparecer perante a associação, João informou que jamais se associara, logo, não poderia ter débitos pendentes. Foi-lhe informado, no entanto, que isto era irrelevante, já que todas as conquistas da associação geravam benefícios para João, que era morador do Bairro Alfa.\n\nÀ luz dessa narrativa, é correto afirmar que:",
    "alternativas": {
      "A": "como é obrigatória a associação de João, o débito é devido, embora ele possa se desassociar a qualquer momento.",
      "B": "ainda que seja beneficiado pelos atos da associação, cabe a João decidir se irá se associar, ou não, logo, o débito é indevido.",
      "C": "caso a associação tenha sido criada com a autorização do Município, a associação de João é tida como obrigatória e o débito é devido.",
      "D": "como as associações não têm fins lucrativos, é vedada a cobrança de mensalidades, logo, o débito é indevido."
    },
    "correta": "B",
    "explicacao": "Art. 5º, XX da CF/88 (liberdade associativa) e Tema 492 do STF: Ninguém pode ser obrigado a associar-se ou a permanecer associado. As taxas de manutenção criadas por associações de moradores não obrigam os não associados ou os que a elas não anuíram."
  },
  {
    "id": 6,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Noções de Direito",
    "enunciado": "A sociedade empresária Alfa almejava celebrar um contrato com o Estado Beta, de modo que pudesse fornecer alguns móveis de sua fabricação. O objective decorria do fato de o Estado Beta estar finalizando a construção de dezenas de escolas públicas, tendo a necessidade de mobiliá-las no momento oportuno.\n\nAo consultar um especialista na matéria, foi corretamente informado ao sócio-gerente de Alfa que:",
    "alternativas": {
      "A": "os contratos celebrados pelo Estado sempre seguem os mesmos parâmetros dos contratos de direito privado, logo, celebraria um contrato de compra e venda de bens móveis.",
      "B": "todo contrato celebrado pelo Estado Beta deve ser antecedido de licitação, logo, a sociedade empresária Alfa somente poderia fornecer móveis a esse ente federativo caso se saísse vencedora em licitação.",
      "C": "ressalvadas as exceções legais, eventual celebração de contrato administrativo com o Estado Beta exigiria que sociedade empresária Alfa fosse vencedora em licitação.",
      "D": "em razão do princípio da eficiência, que exige celeridade nas ações estatais, a realização de licitação é reservada às situações em que a autoridade administrativa identifique a possibilidade de competição."
    },
    "correta": "C",
    "explicacao": "Art. 37, XXI da Constituição Federal e Nova Lei de Licitações (Lei 14.133/21): A regra geral para contratação com o Poder Público é a obrigatoriedade de processo licitatório prévio, ressalvados expressamente os casos previstos em lei (dispensa e inexigibilidade)."
  },
  {
    "id": 7,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Noções de Direito",
    "enunciado": "Ana trabalhava em um grande escritório de contabilidade, tendo sido questionada por Maria, sua colega, em relação aos pontos de aproximação e distanciamento entre os referenciais de previdência e assistência social, em especial na perspectiva do caráter contributivo, ou não.\n\nÀ luz desse questionamento, Ana respondeu corretamente que:",
    "alternativas": {
      "A": "ambas oferecem direitos prestacionais e têm caráter necessariamente contributivo.",
      "B": "a assistência social assegura benefícios independente de qualquer contribuição.",
      "C": "a assistência social se aproxima das características da previdência pública, mas se diferencia da previdência privada.",
      "D": "a assistência social é uma das formas de expressão da previdência social, seguindo as regras gerais desta última."
    },
    "correta": "B",
    "explicacao": "Art. 203 da CF/88: 'A assistência social será prestada a quem dela necessitar, independentemente de contribuição à seguridade social'. Já a Previdência Social possui caráter eminentemente contributivo e filiação obrigatória."
  },
  {
    "id": 8,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Ética Profissional",
    "enunciado": "De acordo com o CÓDIGO DE ÉTICA PROFISSIONAL DO CONTADOR em seu item 6 (letra b), o contador pode transferir o contrato de serviços a seu cargo a outro profissional, com a anuência, sempre por escrito, do:",
    "alternativas": {
      "A": "cliente.",
      "B": "seu superior.",
      "C": "executivo central da entidade em que trabalha.",
      "D": "acionista majoritário."
    },
    "correta": "A",
    "explicacao": "NBC PG 01, item 6, alínea 'b': É facultado ao profissional transferir o contrato de serviços a seu cargo a outro colega, desde que conte com a anuência expressa, e sempre por escrito, do próprio cliente."
  },
  {
    "id": 9,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Ética Profissional",
    "enunciado": "O Código de Ética Profissional do Contador prevê que, na aplicação das sanções éticas, pode ser considerada atenuante a:",
    "alternativas": {
      "A": "ausência de punição ética anterior.",
      "B": "prestação de serviços irrelevantes à contabilidade.",
      "C": "aplicação de desarrimo.",
      "D": "ação desenvolvida contra prerrogativas profissionais."
    },
    "correta": "A",
    "explicacao": "NBC PG 01, item 18: Constitui circunstância atenuante na aplicação das penas éticas a ausência de punição ética anterior (primariedade)."
  },
  {
    "id": 10,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Ética Profissional",
    "enunciado": "De acordo com o Código de Ética Profissional, o contador pode praticar os seguintes atos, à exceção de um. Assinale-o.",
    "alternativas": {
      "A": "Publicar trabalho, científico ou técnico, assinado e sob sua responsabilidade.",
      "B": "Transferir o contrato de serviços a seu cargo a outro profissional, com a anuência do cliente, sempre por escrito.",
      "C": "Transferir integralmente a execução dos serviços a seu cargo a outro profissional, mantendo como sua a responsabilidade técnica.",
      "D": "Indicar, em qualquer modalidade ou veículo de comunicação, títulos, especializações, serviços oferecidos, trabalhos realizados e a relação de clientes, esta quando autorizada por estes."
    },
    "correta": "C",
    "explicacao": "É vedado ao contador transferir integralmente a execução de suas atribuições técnicas a terceiros continuando a assinar como responsável sem a devida execução direta do trabalho."
  },
  {
    "id": 11,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "Para ser reconhecido, um ativo imobilizado precisa atender à definição de ativo imobilizado, ter relevância e representação fidedigna, apresentar um potencial de entrada de recursos econômicos com o uso ou a venda do ativo, e que possa ser mensurado com base em estimativas confiáveis.\n\nSão considerados custos diretamente atribuíveis ao Ativo Imobilizado para sua mensuração no reconhecimento inicial pelo custo histórico, os listados a seguir, à exceção de um. Assinale-o.",
    "alternativas": {
      "A": "Custos de abertura de nova instalação.",
      "B": "Honorários profissionais.",
      "C": "Custos de frete e manuseio.",
      "D": "Custos de preparação do local."
    },
    "correta": "A",
    "explicacao": "NBC TG 27 (R4), item 19: Custos de abertura de nova instalação comercial (start-up costs), custos de introdução de novos produtos ou despesas com propaganda e marketing NÃO são incorporados ao custo do imobilizado, sendo lançados como despesa do período."
  },
  {
    "id": 12,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Teoria da Contabilidade",
    "enunciado": "Uma entidade deseja reconhecer um ativo em seu balanço patrimonial. A sua mensuração envolve estimativas que estão sujeitas a incertezas.\n\nNesse caso, a entidade:",
    "alternativas": {
      "A": "não deve reconhecer nem divulgar o ativo, uma vez que não há objetividade em sua mensuração.",
      "B": "deve reconhecer o ativo sem mencionar a existência de estimativas, uma vez que estas foram elaboradas com zelo e são, portanto, confiáveis.",
      "C": "não deve reconhecer o ativo, mas evidenciá-lo em notas explicativas, uma vez que não há espaço para incertezas nas demonstrações contábeis elaboradas.",
      "D": "deve reconhecer o ativo e descrever e explicar as estimativas de forma clara e precisa, uma vez que o uso de estimativas razoáveis é parte essencial da elaboração de informações financeiras."
    },
    "correta": "D",
    "explicacao": "NBC TG Estrutura Conceitual (CPC 00 R2): O uso de estimativas razoáveis é parte essencial na preparação das demonstrações financeiras e não prejudica a sua utilidade, exigindo-se apenas a devida divulgação e explicação das premissas."
  },
  {
    "id": 13,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Teoria da Contabilidade",
    "enunciado": "Em 2023, uma entidade desreconheceu um ativo de seu balanço patrimonial.\nAssinale a opção que indica uma possível causa para o desreconhecimento.",
    "alternativas": {
      "A": "A entidade decidiu utilizar um terreno para finalidade diferente.",
      "B": "A entidade perdeu o controle de um imóvel, por meio de decisão judicial.",
      "C": "A entidade renegociou o prazo de recebimento de seus clientes, que estavam em situação financeira difícil.",
      "D": "A entidade constatou que as suas máquinas poderiam ser utilizadas por tempo maior do que a vida útil prevista."
    },
    "correta": "B",
    "explicacao": "CPC 00 (R2), item 5.26: O desreconhecimento ocorre quando o item deixa de atender à definição de ativo (por exemplo, quando a entidade perde o controle do recurso, como em perda judicial definitiva ou alienação)."
  },
  {
    "id": 14,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Teoria da Contabilidade",
    "enunciado": "De acordo com o conceito de manutenção de capital financeiro, o lucro é auferido somente se o montante financeiro (ou dinheiro) dos ativos líquidos no final do período exceder o montante financeiro (ou dinheiro) dos ativos líquidos no início do período, após excluir:",
    "alternativas": {
      "A": "compra e venda de ativos fixos durante o período.",
      "B": "distribuições para, e contribuições de, sócios durante o período.",
      "C": "reconhecimento contábil de receitas e de despesas durante o período.",
      "D": "recebimento de receitas e pagamentos de despesas durante o período."
    },
    "correta": "B",
    "explicacao": "CPC 00 (R2), item 8.3: Pelo conceito de manutenção de capital financeiro, o lucro corresponde ao acréscimo no patrimônio líquido após deduzir os aportes dos proprietários e somar as distribuições (dividendos) efetuadas aos proprietários."
  },
  {
    "id": 15,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "Uma empresa apresentava, em seu Balanço Patrimonial de 2023, um valor líquido contábil de R$400.000, correspondente a uma máquina em seu ativo imobilizado (Custo de Aquisição de R$500.000 e Depreciação Acumulada de R$100.000). A empresa realizou o teste de recuperabilidade (impairment) desse bem do ativo em 31/12/2023 e obteve os seguintes valores:\n- Valor em uso: R$380.000\n- Valor justo líquido da despesa de venda: R$390.000\n\nCom base nas informações apresentadas, o valor recuperável dessa máquina é:",
    "alternativas": {
      "A": "R$400.000",
      "B": "R$390.000",
      "C": "R$380.000",
      "D": "R$500.000"
    },
    "correta": "B",
    "explicacao": "NBC TG 01 (CPC 01): O Valor Recuperável é definido como o MAIOR entre o Valor Justo Líquido de Despesas de Venda (R$ 390.000) e o Valor em Uso (R$ 380.000). Portanto, Valor Recuperável = R$ 390.000."
  },
  {
    "id": 16,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "A entidade tem um imóvel para renda avaliada no seu balanço patrimonial pelo valor justo. O valor contábil no início do exercício do ativo é R$1.000. No final do exercício social, considerando o preço por metro quadrado de imóveis semelhantes naquela região, o valor de mercado do imóvel seria R$1.120. Acontece que, caso a entidade vendesse o imóvel, teria que pagar R$50 para um corretor de imóvel.\n\nO valor justo desse imóvel na data de encerramento do exercício social deveria ser de:",
    "alternativas": {
      "A": "R$1.070",
      "B": "R$1.000",
      "C": "R$1.170",
      "D": "R$1.120"
    },
    "correta": "D",
    "explicacao": "NBC TG 28 / NBC TG 46: A mensuração a Valor Justo reflete o preço pelo qual a transação ocorreria no mercado. Os custos de transação (comissão de R$ 50) NÃO deduzem o valor justo registrado na contabilidade (ao contrário do teste de impairment)."
  },
  {
    "id": 17,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "De acordo com o CPC 22 - Informações por Segmento, dois ou mais segmentos operacionais podem ser agregados em um único segmento operacional se a agregação for compatível com o princípio básico desta norma, se os segmentos tiverem características econômicas semelhantes e se forem semelhantes em relação a cada um dos seguintes aspectos, à exceção de um. Assinale-o.",
    "alternativas": {
      "A": "Natureza dos processos de produção ou de distribuição.",
      "B": "Tipo ou a categoria de clientes dos seus produtos e serviços.",
      "C": "Resultados em termos absolutos iguais.",
      "D": "Se aplicável, a natureza do ambiente regulatório."
    },
    "correta": "C",
    "explicacao": "CPC 22, item 12: A norma exige semelhança econômica qualitativa e operacional. Não se exige que os lucros ou receitas em valores numéricos absolutos sejam rigorosamente iguais."
  },
  {
    "id": 18,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Teoria da Contabilidade",
    "enunciado": "Em relação à estruturação das Normas Brasileiras de Contabilidade Técnicas, analise as afirmações a seguir:\n\nI. São convergentes com as normas internacionais emitidas pelo International Accounting Standards Board (IASB).\nII. São convergentes com as normas norte-americanas emitidas pelo Financial Accounting Standards Board (FASB).\nIII. São editadas por necessidades locais, sem equivalentes internacionais.\n\nDe acordo com a Resolução CFC 1.328/11, que dispõe sobre a Estrutura das Normas Brasileiras de Contabilidade Técnicas, as NBC TG são relacionadas ao que se afirma em:",
    "alternativas": {
      "A": "I, somente.",
      "B": "I e II, somente.",
      "C": "I e III, somente.",
      "D": "II e III, somente."
    },
    "correta": "A",
    "explicacao": "Resolução CFC nº 1.328/11: As Normas Brasileiras de Contabilidade Técnicas Gerais (NBC TG) convergem estritamente com as normas internacionais emitidas pelo IASB (IFRS)."
  },
  {
    "id": 19,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Teoria da Contabilidade",
    "enunciado": "De acordo com a NBC TG Estrutura Conceitual - Estrutura Conceitual para Relatório Financeiro, os principais usuários aos quais se destinam os relatórios financeiros para fins gerais são representados por:",
    "alternativas": {
      "A": "empregados, clientes e fornecedores.",
      "B": "detentores de participação societária e interessados em adquiri-la.",
      "C": "população em geral, impactada direta e indiretamente pelos relatórios.",
      "D": "investidores, credores por empréstimos e outros credores, existentes e potenciais."
    },
    "correta": "D",
    "explicacao": "CPC 00 (R2), item 1.2: Os usuários primários (destinatários principais) das demonstrações financeiras de propósito geral são os investidores, credores por empréstimos e outros credores, tanto existentes quanto potenciais."
  },
  {
    "id": 20,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "Em 01/01/2024, o estoque de uma loja de brinquedos, formado por 10 bonecas, era de R$500.\nNo referido mês, foram observados os seguintes fatos em relação às bonecas:\n• 05/01: compra de 20 unidades, por R$62 cada.\n• 12/01: venda de 12 unidades, por R$90 cada.\n• 17/01: compra de 15 unidades, por R$69 cada.\n• 25/01: venda de 18 unidades, por R$100 cada.\n\nAssinale a opção que indica o valor do estoque final de bonecas em 31/01/2024, considerando que a loja utiliza o método do Custo Médio Ponderado Móvel.",
    "alternativas": {
      "A": "R$376,30.",
      "B": "R$758,33.",
      "C": "R$925,00.",
      "D": "R$945,00."
    },
    "correta": "D",
    "explicacao": "1. Inicial: 10 un a R$ 50 = R$ 500.\n2. Compra 05/01: +20 un a R$ 62 = R$ 1.240. Saldo: 30 un a R$ 1.740 (Custo médio = R$ 58,00).\n3. Venda 12/01: Saída de 12 un a R$ 58. Saldo: 18 un a R$ 58 = R$ 1.044,00.\n4. Compra 17/01: +15 un a R$ 69 = R$ 1.035. Saldo: 33 un a R$ 2.079 (Novo custo médio = R$ 2.079 / 33 = R$ 63,00).\n5. Venda 25/01: Saída de 18 un a R$ 63. Saldo final = 15 un x R$ 63,00 = R$ 945,00."
  },
  {
    "id": 21,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "Uma joalheria apresenta, em seu Balanço Patrimonial, três imóveis. O primeiro, onde são realizadas as vendas da loja, é avaliado por R$900.000. O segundo, avaliado por R$700.000, é alugado a terceiros. Já o terceiro, que funciona como escritório e onde acontecem as atividades administrativas, é avaliado por R$500.000.\n\nConsiderando apenas esses fatos, assinale a opção que indica o saldo do ativo imobilizado da joalheria.",
    "alternativas": {
      "A": "R$500.000.",
      "B": "R$900.000.",
      "C": "R$1.400.000.",
      "D": "R$2.100.000."
    },
    "correta": "C",
    "explicacao": "- Imóvel 1 (loja/vendas): Imobilizado (uso próprio) = R$ 900.000.\n- Imóvel 2 (alugado a terceiros): Propriedade para Investimento (CPC 28) = R$ 700.000 (não integra o imobilizado).\n- Imóvel 3 (administração): Imobilizado (uso próprio) = R$ 500.000.\nTotal Imobilizado = 900.000 + 500.000 = R$ 1.400.000."
  },
  {
    "id": 22,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "Em 31/12/2023, a Cia Lua apresentava os seguintes saldos em seu ativo:\n- Aplicações financeiras com vencimento em 720 dias: R$70.000;\n- Clientes com previsão de recebimento em 380 dias: R$60.000;\n- Disponibilidades: R$50.000;\n- Estoques com previsão de venda em até 180 dias: R$40.000;\n- Perdas estimadas com crédito de liquidação duvidosa: R$6.000;\n- Perdas estimadas com desvalorização de estoque: R$8.000.\n\nAssinale a opção que indica o saldo do ativo circulante em 31/12/2023.",
    "alternativas": {
      "A": "R$76.000.",
      "B": "R$82.000.",
      "C": "R$90.000.",
      "D": "R$136.000."
    },
    "correta": "A",
    "explicacao": "Ativo Circulante abrange disponibilidades e realizações até 31/12/2024 (365 dias):\n- Disponibilidades: R$ 50.000\n- Estoques: R$ 40.000\n- (-) Perdas desvalorização estoque: (R$ 8.000)\n- (-) PECLD: (R$ 6.000)\nTotal = 50.000 + 40.000 - 8.000 - 6.000 = R$ 76.000. (Clientes de 380 dias e aplicações de 720 dias pertencem ao RLP)."
  },
  {
    "id": 23,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "De acordo com a NBC TG 26 (R5) – Apresentação das Demonstrações Contábeis, além dos itens requeridos em outras normas, a demonstração do resultado do período deve incluir as rubricas a seguir, com exceção de uma. Assinale-a.",
    "alternativas": {
      "A": "Custos de financiamento.",
      "B": "Distribuição do resultado do período.",
      "C": "Parcela dos resultados de empresas investidas reconhecida por meio do método da equivalência patrimonial.",
      "D": "Ganhos e perdas decorrentes do desreconhecimento de ativos financeiros mensurados pelo custo amortizado."
    },
    "correta": "B",
    "explicacao": "NBC TG 26 (R5), item 82: A destinação/distribuição do lucro (dividendos, reservas) é evidenciada na DMPL ou DLPA, e não na Demonstração do Resultado do Exercício (DRE)."
  },
  {
    "id": 24,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "Leia o fragmento a seguir:\n'Resultado abrangente é a mutação que ocorre no _____ durante um período que resulta de transações e outros eventos que não sejam derivados de transações com os sócios na sua qualidade de proprietários.'\n\nAssinale a opção que completa corretamente a lacuna do fragmento.",
    "alternativas": {
      "A": "ativo",
      "B": "passivo",
      "C": "resultado",
      "D": "patrimônio líquido"
    },
    "correta": "D",
    "explicacao": "NBC TG 26 (R5), item 7: Resultado abrangente compreende todas as mutações no Patrimônio Líquido durante o período que não derivam de transações com sócios/acionistas na condição de proprietários."
  },
  {
    "id": 25,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "Uma empresa que exerce a atividade de auditoria independente elabora a sua Demonstração dos Fluxos de Caixa de acordo com o método indireto.\nPara o cálculo do lucro ajustado, a empresa deve adicionar ao lucro líquido, como ajuste, a despesa de:",
    "alternativas": {
      "A": "aluguel de imóveis.",
      "B": "salários de empregados.",
      "C": "salários de mão de obra terceirizada.",
      "D": "depreciação dos ativos imobilizados."
    },
    "correta": "D",
    "explicacao": "Na DFC pelo método indireto, o lucro líquido deve ser ajustado pelos itens que não afetam as disponibilidades de caixa da entidade, como a despesa com depreciação e amortização."
  },
  {
    "id": 26,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "Uma empresa que atua na atividade de perícia contábil apresentou as seguintes receitas em 2023:\n- Prestação de serviços: R$200.000;\n- Venda de ativo imobilizado: R$120.000;\n- Equivalência Patrimonial: R$50.000;\n- Financeiras: R$30.000.\n\nAssinale a opção que indica o valor adicionado recebido em transferência da empresa de acordo com a Demonstração do Valor Adicionado da empresa.",
    "alternativas": {
      "A": "R$50.000.",
      "B": "R$80.000.",
      "C": "R$200.000.",
      "D": "R$320.000."
    },
    "correta": "B",
    "explicacao": "NBC TG 09 (DVA): O grupo 'Valor Adicionado Recebido em Transferência' é composto pelo Resultado de Equivalência Patrimonial (R$ 50.000) somado às Receitas Financeiras (R$ 30.000) = R$ 80.000."
  },
  {
    "id": 27,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "A Cia A é controladora da Cia B mediante participação societária equivalente a 90% do capital social da Cia B. No balanço patrimonial, a participação dos não controladores deve ser apresentada:",
    "alternativas": {
      "A": "no passivo, no balanço patrimonial consolidado.",
      "B": "no passivo, no balanço patrimonial individual da Cia A.",
      "C": "no patrimônio líquido, no balanço patrimonial individual da Cia A.",
      "D": "no patrimônio líquido, no balanço patrimonial consolidado."
    },
    "correta": "D",
    "explicacao": "NBC TG 36 (R3), item 22: No balanço patrimonial consolidado, a participação dos não controladores deve constar dentro do Patrimônio Líquido, destacada separadamente do patrimônio líquido atribuível aos proprietários da controladora."
  },
  {
    "id": 28,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "As Cias Alfa e Beta apresentavam os seguintes balanços patrimoniais em 31/12/2023:\n- Cia Alfa: Terrenos R$250.000; Investimentos Cia Beta R$400.000; Caixa R$650.000.\n- Cia Beta: Caixa R$400.000; Capital Social R$400.000.\nEm 10/01/2024, a Cia Beta adquiriu terreno que pertencia à Cia Alfa, por R$280.000, à vista.\n\nAssinale a opção que indica os valores de mensuração do terreno, em 31/01/2024, no balanço patrimonial individual da Cia Beta e no balanço patrimonial consolidado, respectivamente.",
    "alternativas": {
      "A": "R$250.000 e R$250.000.",
      "B": "R$250.000 e R$280.000.",
      "C": "R$280.000 e R$250.000.",
      "D": "R$280.000 e R$280.000."
    },
    "correta": "C",
    "explicacao": "No balanço individual da compradora (Beta), o terreno entra pelo custo histórico de aquisição pago (R$ 280.000). No balanço consolidado, os resultados não realizados entre empresas do grupo são eliminados, retornando o bem ao seu valor de custo original para o grupo econômico (R$ 250.000)."
  },
  {
    "id": 29,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "Uma sociedade empresária apresenta em seu balanço patrimonial itens monetários em moeda estrangeira. De acordo com a NBC TG 02 (R3) - Efeitos das Mudanças nas Taxas de Câmbio e Conversão de Demonstrações Contábeis, esses itens devem ser convertidos utilizando-se a taxa de câmbio:",
    "alternativas": {
      "A": "média anual.",
      "B": "de fechamento.",
      "C": "vigente na data da transação.",
      "D": "estimada para a data de vencimento de tais itens monetários."
    },
    "correta": "B",
    "explicacao": "NBC TG 02 (R3), item 23(a): Os itens monetários expressos em moeda estrangeira devem ser convertidos na data de encerramento do balanço com a utilização da taxa de câmbio de fechamento."
  },
  {
    "id": 30,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "Em janeiro de 2024, Joana adquiriu ingresso para um show musical que aconteceria em 11/02/2024. O show estava agendado para começar às 18 horas, mas só teve início às 22 horas. Joana precisou sair às 21 horas, de modo que não assistiu ao show.\nPor conta do atraso, Joana entrou na justiça contra os organizadores do show, pedindo a devolução do preço do ingresso, que havia custado R$400, e uma indenização por danos morais, de R$1.000.\nOs advogados dos organizadores do show julgaram que a necessidade de pagamento decorrente da perda da causa por danos morais era possível, enquanto a perda da causa pela devolução do preço do ingresso, era provável. Assinale a opção que indica o valor da provisão reconhecida pelos organizadores do show, devido à causa de Joana.",
    "alternativas": {
      "A": "Zero.",
      "B": "R$400.",
      "C": "R$1.000.",
      "D": "R$1.400."
    },
    "correta": "B",
    "explicacao": "CPC 25: Apenas perdas classificadas como prováveis geram reconhecimento de Provisão no Passivo (R$ 400 da devolução do ingresso). Obrigações com probabilidade de saída possível não são provisionadas, apenas divulgadas em notas explicativas."
  },
  {
    "id": 31,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "Em relação aos ativos, no Balanço Patrimonial de uma entidade, assinale a afirmativa correta, de acordo com a Lei nº 6.404/76 e alterações.",
    "alternativas": {
      "A": "No intangível estão as participações permanentes em outras sociedades e os direitos de qualquer natureza, não classificáveis no ativo circulante.",
      "B": "No imobilizado estão os direitos que tenham por objeto bens incorpóreos destinados à manutenção da companhia ou exercidos com essa finalidade.",
      "C": "Em investimentos estão os direitos que tenham por objeto bens corpóreos destinados à manutenção das atividades da entidade ou exercidos com essa finalidade.",
      "D": "No circulante estão as disponibilidades, os direitos realizáveis no curso do exercício social subsequente e as aplicações de recursos em despesas do exercício seguinte."
    },
    "correta": "D",
    "explicacao": "Art. 179, I da Lei 6.404/76: 'No ativo circulante: as disponibilidades, os direitos realizáveis no curso do exercício social subsequente e as aplicações de recursos em despesas do exercício seguinte'."
  },
  {
    "id": 32,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "Uma sociedade empresária apresentava os seguintes saldos relacionados ao capital social em 31/12/2023:\n- Capital autorizado: R$500.000;\n- Capital a integralizar: R$40.000;\n- Capital a subscrever: R$80.000.\n\nAssinale a opção que indica o capital social realizado da sociedade empresária em 31/12/2023.",
    "alternativas": {
      "A": "R$380.000.",
      "B": "R$420.000.",
      "C": "R$460.000.",
      "D": "R$540.000."
    },
    "correta": "A",
    "explicacao": "1. Capital Subscrito = Capital Autorizado (500.000) - Capital a Subscrever (80.000) = R$ 420.000.\n2. Capital Realizado (Integralizado) = Capital Subscrito (420.000) - Capital a Integralizar (40.000) = R$ 380.000."
  },
  {
    "id": 33,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "Em relação às contas apresentadas no balanço patrimonial de uma entidade, avalie se as seguintes contas são de natureza devedora:\n\nI. Adiantamento a sócio.\nII. Receitas antecipadas.\nIII. Ações em tesouraria.\n\nSão, de fato, contas de natureza devedora:",
    "alternativas": {
      "A": "I, II e III.",
      "B": "I e II, somente.",
      "C": "I e III, somente.",
      "D": "II e III, somente."
    },
    "correta": "C",
    "explicacao": "I. Adiantamento a sócio: Ativo (Direito) = Natureza Devedora.\nII. Receitas antecipadas: Passivo (Obrigação presente) = Natureza Credora.\nIII. Ações em tesouraria: Retificadora do Patrimônio Líquido = Natureza Devedora."
  },
  {
    "id": 34,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "Em 01/01/2024, Clara matriculou seus filhos em aulas de natação, por meio de pacote semestral de R$4.200, pagos à vista. Clara acordou com a escola de natação que seus filhos não frequentariam as aulas no mês de abril, de modo que o pacote teria validade até 31/07/2024. As crianças iniciaram as aulas em 01/01.\n\nAssinale a opção que indica a receita contabilizada pela escola de natação em janeiro de 2024, de acordo com o Regime de Competência.",
    "alternativas": {
      "A": "Zero.",
      "B": "R$600.",
      "C": "R$700.",
      "D": "R$4.200."
    },
    "correta": "B",
    "explicacao": "Pelo entendimento adotado pela banca FGV, o contrato vigora ao longo de 7 meses (de 01/01 a 31/07), apropriando-se a receita linearmente ao longo do prazo contratual: R$ 4.200 / 7 meses = R$ 600,00 por mês."
  },
  {
    "id": 35,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "De acordo com a NBC TG 46 (R2) – Mensuração do Valor Justo, a mensuração do valor justo presume que o ativo ou o passivo é trocado em uma transação não forçada entre participantes do mercado para a venda do ativo ou a transferência do passivo na data de mensuração nas condições atuais de mercado.\n\nNa ausência de mercado principal, a mensuração do valor justo presume que a transação para a venda do ativo ocorre no mercado:",
    "alternativas": {
      "A": "mais vantajoso.",
      "B": "mais próximo geograficamente.",
      "C": "onde estão situados os principais competidores.",
      "D": "onde está localizada a mão de obra relacionada à produção."
    },
    "correta": "A",
    "explicacao": "NBC TG 46 (R2), item 16: Na ausência do mercado principal (com maior volume e nível de atividade), a mensuração a valor justo assume que a transação ocorre no mercado mais vantajoso."
  },
  {
    "id": 36,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Geral",
    "enunciado": "Em 01/01/2022, a Editora XYZ adquiriu, por R$540.000, os direitos autorais de um livro por seis anos, a partir dessa data. Em 31/12/2022, a Editora estimou que o valor recuperável dos direitos, a partir dessa data, era de R$470.000. Assinale a opção que indica a amortização acumulada dos direitos autorais em 31/12/2023, antes da realização do teste de recuperabilidade, considerando que a editora segue as normas contábeis de contabilidade brasileiras.",
    "alternativas": {
      "A": "R$94.000.",
      "B": "R$180.000.",
      "C": "R$184.000.",
      "D": "R$188.000."
    },
    "correta": "B",
    "explicacao": "Amortização linear anual = R$ 540.000 / 6 anos = R$ 90.000 ao ano.\nEm 31/12/2022: Valor contábil = 540.000 - 90.000 = 450.000. Como o valor recuperável era 470.000, não houve impairment.\nEm 31/12/2023 completam-se 2 anos de amortização: 2 x R$ 90.000 = R$ 180.000."
  },
  {
    "id": 37,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade de Custos",
    "enunciado": "Relacione os tipos de gastos a seguir com seus respectivos conceitos:\n\n1. Custo\n2. Despesa\n3. Investimento\n\n( ) Gasto ativado em função de sua vida útil ou de benefícios atribuíveis a períodos futuros.\n( ) Gasto relativo ao consumo de recursos utilizados na produção de outros bens ou serviços.\n( ) Gasto relativo a bem ou serviço consumido direta ou indiretamente para obtenção de receitas, manutenção da entidade e remuneração do capital de terceiros.\n\nAssinale a opção que mostra a relação correta, na ordem apresentada.",
    "alternativas": {
      "A": "1 – 3 – 2.",
      "B": "2 – 1 – 3.",
      "C": "3 – 1 – 2.",
      "D": "3 – 2 – 1."
    },
    "correta": "C",
    "explicacao": "- (3) Investimento: gasto ativado visando benefícios futuros.\n- (1) Custo: gasto incorrido no processo produtivo de bens ou serviços.\n- (2) Despesa: consumo voluntário para manutenção do negócio e obtenção de receitas."
  },
  {
    "id": 38,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade de Custos",
    "enunciado": "Um estúdio de pilates oferece apenas aulas individuais. Todas as suas operações são realizadas à vista. O preço da hora-aula é de R$200. Já o custo variável por aula referente ao pagamento dos instrutores é de R$120. Além disso, o estúdio paga, mensalmente, o salário da secretária e o do contador que são, respectivamente, de R$3.000 e R$6.000. Já a depreciação mensal dos aparelhos utilizados é de R$400. O estúdio ainda incorre e paga a despesa mensal de aluguel, que é de R$5.000.\n\nO ponto de equilíbrio financeiro do estúdio, em número de aulas, é:",
    "alternativas": {
      "A": "113.",
      "B": "118.",
      "C": "175.",
      "D": "180."
    },
    "correta": "C",
    "explicacao": "1. Margem de Contribuição Unitária = Preço (200) - CV (120) = R$ 80,00.\n2. Custos/Despesas Fixos Desembolsáveis = Secretária (3.000) + Contador (6.000) + Aluguel (5.000) = R$ 14.000,00 (exclui a depreciação de 400 por ser não financeira).\n3. Ponto de Equilíbrio Financeiro = 14.000 / 80 = 175 aulas."
  },
  {
    "id": 39,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade de Custos",
    "enunciado": "Uma relojoaria vende um determinado tipo de relógio por R$800 cada. Além disso, o seu ponto de equilíbrio é de 400 unidades de relógio. Em maio de 2024, a receita apurada pela loja foi de R$500.000.\n\nA margem de segurança da relojoaria em maio de 2024 foi de:",
    "alternativas": {
      "A": "36,00%.",
      "B": "43,75%.",
      "C": "56,25%.",
      "D": "64,00%."
    },
    "correta": "A",
    "explicacao": "1. Receita no Ponto de Equilíbrio = 400 un x R$ 800 = R$ 320.000.\n2. Receita Real = R$ 500.000.\n3. Margem de Segurança = Receita Real (500.000) - Receita do PE (320.000) = R$ 180.000.\n4. Margem de Segurança em % = 180.000 / 500.000 = 0,36 = 36%."
  },
  {
    "id": 40,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Controladoria e Análise",
    "enunciado": "Em 31/12/2023, o passivo de uma sociedade empresária era de R$400.000, já o seu patrimônio líquido era de R$600.000. O indicador de endividamento geral da sociedade empresária na data era:",
    "alternativas": {
      "A": "0,33.",
      "B": "0,40.",
      "C": "0,60.",
      "D": "0,67."
    },
    "correta": "B",
    "explicacao": "1. Ativo Total = Passivo Exigível (400.000) + Patrimônio Líquido (600.000) = R$ 1.000.000.\n2. Grau de Endividamento Geral = Passivo Exigível / Ativo Total = 400.000 / 1.000.000 = 0,40."
  },
  {
    "id": 41,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade de Custos",
    "enunciado": "Em janeiro de 2024, Camila estava planejando viajar a Paris, em junho. Em janeiro, Camila pagou antecipadamente os passeios e a hospedagem, que custaram R$2.000 e R$4.000, respectivamente. Os valores não eram reembolsáveis. Em maio de 2024, Camila tentou comprar a sua passagem, que estava custando R$20.000. O valor era muito mais caro do que o esperado por ela. Deste modo, Camila desistiu de viajar.\n\nAssinale a opção que indica o valor classificado como 'custo perdido' (sunk cost), na situação.",
    "alternativas": {
      "A": "Zero.",
      "B": "R$6.000.",
      "C": "R$20.000.",
      "D": "R$26.000."
    },
    "correta": "B",
    "explicacao": "Custo Perdido (sunk cost) corresponde aos gastos já incorridos no passado, irrecuperáveis e que não podem ser modificados por decisões presentes ou futuras: R$ 2.000 (passeios) + R$ 4.000 (hospedagem) = R$ 6.000."
  },
  {
    "id": 42,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Controladoria e Análise",
    "enunciado": "Um supermercado apresenta os seguintes prazos médios:\n• de estocagem: 4 dias.\n• de recebimento de clientes: 20 dias.\n• de pagamento a fornecedores: 30 dias.\n\nO ciclo financeiro do supermercado é favorável em:",
    "alternativas": {
      "A": "6 dias.",
      "B": "10 dias.",
      "C": "14 dias.",
      "D": "24 dias."
    },
    "correta": "A",
    "explicacao": "1. Ciclo Operacional = Prazo Médio Estocagem (4) + Prazo Médio Recebimento (20) = 24 dias.\n2. Ciclo Financeiro = Ciclo Operacional (24) - Prazo Médio Fornecedores (30) = -6 dias.\nPor ser negativo, o supermercado recebe antes de pagar seus fornecedores, resultando em um ciclo financeiro favorável em 6 dias."
  },
  {
    "id": 43,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Pública",
    "enunciado": "Um ente público realizou o reconhecimento, a título de doação, de três imóveis para funcionamento de cinco unidades de saúde pública. Após enquadrar o reconhecimento da transação como uma 'Receita sem Contraprestação', a contabilidade procedeu: (1) a verificação dos benefícios econômicos futuros e potencial de serviços associados ao ativo; e (2) a mensuração do valor justo dos imóveis em conformidade com as características qualitativas e observância das restrições da informação contábil.\n\nDe acordo com a NBC TSP 01 – Receita sem Contraprestação e com o Manual de Contabilidade Aplicado ao Setor Público (MCASP), a contrapartida, no patrimônio público, do reconhecimento dos imóveis no ativo deverá ser classificada como:",
    "alternativas": {
      "A": "variação patrimonial aumentativa (VPA).",
      "B": "variação patrimonial diminutiva (VPD).",
      "C": "receita de doação.",
      "D": "receita de capital."
    },
    "correta": "A",
    "explicacao": "Pelo regime de competência patrimonial na contabilidade pública, a incorporação de ativos por doação sem encargo aumenta a situação líquida do ente, sendo escriturada em contrapartida a uma Variação Patrimonial Aumentativa (VPA)."
  },
  {
    "id": 44,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Pública",
    "enunciado": "Após um incêndio que comprometeu permanentemente três andares do imóvel em que funciona a sede administrativa, um ente público observou que a perda dos benefícios econômicos futuros ou potencial de serviços do ativo superava o reconhecimento sistemático da depreciação lançada mensalmente.\n\nEm cumprimento ao Manual de Contabilidade Aplicado ao Setor Público (MCASP) e às Normas Brasileiras de Contabilidade Aplicadas ao Setor Público (NBC TSP), o procedimento contábil para representação do fenômeno nas atuais condições ocorrerá por meio de:",
    "alternativas": {
      "A": "depreciação.",
      "B": "amortização.",
      "C": "exaustão.",
      "D": "redução ao valor recuperável."
    },
    "correta": "D",
    "explicacao": "NBC TSP 09 / MCASP: Quando o potencial de serviços ou benefícios de um ativo do setor público sofrer perda extraordinária decorrente de dano físico ou sinistro superando a depreciação normal, procede-se ao teste e registro de Redução ao Valor Recuperável (impairment)."
  },
  {
    "id": 45,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Contabilidade Pública",
    "enunciado": "No mês de março de 2024, um grupo de mães acionou uma creche do setor público na Justiça, por não oferecer as refeições apropriadas. As mães pediam o recebimento de R$100.000 a título de indenização. Os advogados contratados pela creche estimaram que a saída de recursos era provável, uma vez que uma causa semelhante foi perdida pela creche no ano anterior. Em 2023, a creche precisou pagar R$80.000 às mães. No entanto, por ser uma causa recorrente, os advogados estimaram que desta vez o desembolso necessário seria de R$90.000. Assinale a opção que indica a provisão para contingências da creche, relacionada à causa.",
    "alternativas": {
      "A": "Zero.",
      "B": "R$80.000.",
      "C": "R$90.000.",
      "D": "R$100.000."
    },
    "correta": "C",
    "explicacao": "NBC TSP 03: Provisões para causas com probabilidade de saída provável devem ser mensuradas pela melhor estimativa do desembolso exigido na data de fechamento, que corresponde aos R$ 90.000 indicados pelo corpo jurídico."
  },
  {
    "id": 46,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Governança e Compliance",
    "enunciado": "Em relação à estrutura de compliance de uma empresa, avalie se as seguintes afirmativas estão corretas:\n\nI. Visa à redução de riscos.\nII. Sua adoção melhora a transparência do negócio.\nIII. Preserva os controles éticos e de sustentabilidade corporativa.\n\nEstá correto o que se afirma em:",
    "alternativas": {
      "A": "I e II, somente.",
      "B": "I e III, somente.",
      "C": "II e III, somente.",
      "D": "I, II e III."
    },
    "correta": "D",
    "explicacao": "Todas as afirmativas descrevem pilares fundamentais de programas de compliance e integridade corporativa: mitigação de riscos de conformidade, fortalecimento da transparência e fomento aos princípios éticos da organização."
  },
  {
    "id": 47,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Auditoria Contábil",
    "enunciado": "Com relação à auditoria de demonstrações contábeis, avalie se afirmativas a seguir são verdadeiras (V) ou falsas (F):\n\n( ) O objetivo da auditoria é aumentar o grau de confiança nas demonstrações contábeis por parte dos usuários.\n( ) O objetivo da auditoria é alcançado mediante a expressão de uma opinião pelo auditor sobre se as demonstrações contábeis foram elaboradas, em todos os aspectos relevantes, em conformidade com uma estrutura de relatório financeiro aplicável.\n( ) As demonstrações contábeis sujeitas à auditoria são as da entidade, elaboradas pela sua administração, com supervisão geral dos responsáveis pela governança.\n\nAs afirmativas são, respectivamente:",
    "alternativas": {
      "A": "V – V – V.",
      "B": "V – F – V.",
      "C": "F – V – V.",
      "D": "V – V – F."
    },
    "correta": "A",
    "explicacao": "NBC TA 200 (Objetivos Gerais do Auditor Independente), itens 3 e 4: Todas as três afirmações correspondem fielmente ao texto da norma técnica."
  },
  {
    "id": 48,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Auditoria Contábil",
    "enunciado": "Ao realizar a auditoria independente de uma sociedade empresária, o auditor verificou que não seria possível a obtenção de evidência apropriada e suficiente de auditoria para fundamentar a sua opinião. No entanto, concluiu que os possíveis efeitos de distorções não detectadas sobre as demonstrações contábeis poderiam ser relevantes, mas não generalizados.\n\nNesse caso, o auditor deve expressar uma opinião:",
    "alternativas": {
      "A": "adversa.",
      "B": "sem ressalva.",
      "C": "com ressalva.",
      "D": "com abstenção."
    },
    "correta": "C",
    "explicacao": "NBC TA 705, item 7(b): Quando o auditor não consegue obter evidência suficiente e apropriada e os possíveis efeitos são RELEVANTES, PORÉM NÃO GENERALIZADOS, ele deve emitir Relatório com Opinião com Ressalva."
  },
  {
    "id": 49,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Perícia Contábil",
    "enunciado": "De acordo com a NBC TP 01 (R1) e NBC PP 01 (R1), avalie as afirmativas a seguir:\n\nI. Quando se tratar de laudo pericial contábil assinado por peritos em conjunto, há responsabilidade solidária sobre o referido documento.\nII. A legislação penal determina responsabilidades e penalidades para o profissional que exerce a função de perito, as quais consistem em multa, indenização e inabilitação.\nIII. A perícia judicial é exercida sob a tutela do Poder Judiciário, ao passo que a perícia extrajudicial é exercida sob a tutela do Poder Executivo ou do Poder Legislativo.\nIV. O planejamento deve ser revisado e atualizado sempre que fatos novos surjam no decorrer da perícia.\n\nEstão corretas apenas as afirmativas:",
    "alternativas": {
      "A": "II e III.",
      "B": "I e IV.",
      "C": "I, III e IV.",
      "D": "II, III e IV."
    },
    "correta": "B",
    "explicacao": "- I. Correta: A assinatura conjunta implica corresponsabilidade solidária.\n- II. Incorreta: Multa, indenização e inabilitação decorrem da esfera civil e processual (CPC arts. 158/161); a pena penal típica é detenção/reclusão (art. 342 CP - falsa perícia).\n- III. Incorreta: Perícia extrajudicial é realizada fora de demandas judiciais (arbitral, estatal, voluntária), não se limitando à tutela dos outros dois poderes.\n- IV. Correta: O planejamento da perícia é dinâmico e revisável frente a fatos supervenientes."
  },
  {
    "id": 50,
    "tipo": "Prova Anterior",
    "origem": "CFC 2024.1 - FGV",
    "disciplina": "Perícia Contábil",
    "enunciado": "Em relação à perícia contábil, avalie as afirmativas a seguir:\n\nI. O laudo pericial contábil e o parecer pericial contábil devem ser elaborados somente por contador ou pessoa jurídica, se a lei assim permitir, que estejam devidamente registrados e habilitados.\nII. O perito deve comprovar sua habilitação por intermédio de Certidão de Regularidade Profissional emitida pelos Conselhos Regionais de Contabilidade ou do Cadastro Nacional de Peritos Contábeis do CFC.\nIII. A aprovação no Exame de Qualificação Técnica (EQT) para perito contábil assegura ao contador o registro no Cadastro Nacional de Peritos Contábeis (CNPC) do Conselho Federal de Contabilidade (CFC). Este exame tem por objetivo aferir o nível de conhecimento e a competência técnico-profissional necessários ao contador que pretende atuar na atividade de perícia contábil.\n\nEstá correto o que se afirma em:",
    "alternativas": {
      "A": "I e II, apenas.",
      "B": "I e III, apenas.",
      "C": "II e III, apenas.",
      "D": "I, II e III."
    },
    "correta": "C",
    "explicacao": "A afirmativa I está errada porque a elaboração e assinatura do laudo pericial contábil é atribuição privativa e personalíssima do contador (PESSOA FÍSICA), sendo vedada a nomeação ou emissão de laudo pericial por pessoa jurídica. As afirmativas II e III estão plenamente de acordo com as normas do CFC."
  }
];
```

---
