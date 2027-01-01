---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: d5f3dfbfe8906252b6b486778b89d4a249ae02296ccc294a8c911c281868c34e
title: Fairness para a empresa agente
collection: architect
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/architect/next/pt-br/well-architected/guides/agentic-enterprise-fairness.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/agentic-enterprise-fairness.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 8150c5ed3c738dc3d946db242a7699142743c1530eb43367b349048e11ab748a
products:
  - Estrutura bem arquitetada
  - Architect Site Content Repo
---
# Fairness para a empresa agente

<img style="width:100%;margin:1rem 0" src="https://architect.salesforce.com/ns-assets/well-architected/agentic-enterprise-fairness-banner.png" alt="Justiça para a Empresa Agente">

## Visão geral

Quando agentes autônomos tomam decisões que afetam clientes, funcionários e comunidades, a equidade se torna a qualidade arquitetônica que diferencia a automação responsável da automação prejudicial. Agentes da Agentforce que operam com supervisão humana limitada perpetuam e amplificam o viés em escala sem precedentes, transformando padrões discriminatórios individuais em desigualdade sistêmica. A imparcialidade em sistemas agentes é uma preocupação arquitetônica de primeira classe na plataforma Salesforce, que combina a imparcialidade de IA, a acessibilidade, a supervisão humana, a responsabilidade algorítmica e a governança ética em um pilar arquitetônico unificado.

Esta página aborda desafios de equidade exclusivos para arquiteturas de agentes. Os princípios fundamentais de equidade, os requisitos de acessibilidade e as estruturas de governança ética estão abrangidos pelo pilar de [Justiça](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/fairness.html). Aqui, focamos as considerações sobre agentes autônomos: detecção de viés para agentes que tomam decisões consequenciais e padrões de supervisão que visam tornar a responsabilidade substancial em vez de nominal, transparência que permite que os usuários afetados contestem decisões e recursos de plataforma como a Camada de Trust do Einstein que dão suporte à prática de IA responsável por meio de controles de dados e registro de auditoria.

## Fairness de IA para agentes autônomos

Os agentes do Agentforce aprendem padrões de dados de treinamento, fontes de recuperação e interações do mundo real. Quando essas origens contêm um viés refletindo discriminação histórica ou desequilíbrios demográficos, os agentes perpetuam esse viés com eficiência algorítmica que afeta milhares de usuários antes que os humanos detectem o padrão.

### Origens de viés em sistemas do agente

- **Viés do modelo de base:** Modelos de idioma grandes (LLMs) são treinados em dados em escala da Internet contendo vieses sociais sobre raça, gênero, idade, deficiência e outras características protegidas. Esses vieses aparecem nas respostas do agente mesmo sem instruções discriminatórias explícitas e provavelmente não serão totalmente resolvidos apenas por meio da engenharia de instruções ou testes; eles refletem padrões parcialmente inerentes aos dados de treinamento de escala na Internet. Por exemplo, um agente de contratação Agentforce pode descrever papéis de liderança usando padrões de linguagem masculina. Ou, um agente de serviço pode responder de forma diferente aos clientes cujo nome sinalizar a etnia ou o gênero não majoritário – um problema de qualidade representativa que pode afetar a experiência do cliente independentemente de qualquer resultado da decisão.

Teste os agentes sistematicamente quanto ao viés demográfico usando diversas personas que representam grupos protegidos. Gere solicitações idênticas variando apenas os sinais demográficos, como nomes, locais ou estilos de comunicação. Compare respostas do agente entre personas para diferenças de qualidade, variações de tom e discrepâncias de resultado.

- **Falhas na representação de dados de treinamento:** Se os dados históricos de gerenciamento de relacionamento com o cliente (CRM) da sua organização não representarem certos segmentos de clientes, os agentes do Agentforce treinados ou fundamentados nesses dados terão um desempenho ruim para esses segmentos. Um agente de pontuação de lead treinado em dez anos de dados de oportunidade subestima sistematicamente clientes potenciais de regiões geográficas que sua equipe de vendas historicamente não priorizou, criando um loop de feedback em que o viés algorítmico combina o viés humano.

Antes de usar dados do Salesforce para treinamento do agente ou a fundamentação de Geração de recuperação ampliada (RAG), audite a representação demográfica. Identifique grupos subrepresentados e avalie se lacunas de representação refletem diferenças comerciais legítimas ou discriminação histórica. Reduza desequilíbrios por meio de aumento de dados ou mitigação de viés explícita antes de implantar agentes; alguns vieses residuais tendem a permanecer e geralmente são gerenciados por meio de monitoramento e supervisão downstream, em vez de uma pré-implementação resolvida.

- **Viés de recuperação em sistemas RAG:** Agentes Agentforce usando respostas de base RAG em bases do Knowledge, segmentos do Data 360 e registros do Salesforce. Quando essas origens de recuperação contêm conteúdo com viés ou variam em qualidade entre grupos demográficos, o agente implantado pode levar esse viés para as experiências dos usuários afetados. Para reduzir esse risco, audite as fontes de recuperação antes da produção como uma prática recomendada. Um agente de serviço que recupera artigos do Knowledge que oferecem solução de problemas detalhada para clientes corporativos, mas apenas respostas genéricas para clientes de pequenas empresas, perpetuará disparidades de qualidade de serviço, uma preocupação de equidade em que o nível de cliente se correlaciona com características protegidas.

Auditar bases de Knowledge e fontes de recuperação para lacunas de representação demográfica e disparidades de qualidade. Quando as lacunas são difíceis de fechar, trate essas limitações como proteções no local em que o agente é adequado. Garanta que a qualidade, a completude e a precisão da documentação sejam comparáveis em todos os segmentos do cliente. Inclua a representação diversificada em exemplos de conteúdo em vez de usar como padrão referências de cultura majoritária que alienem usuários subrepresentados.

- **Viés do padrão de interação:** Os agentes podem adaptar o comportamento com base em dicas conversacionais correlacionadas a características protegidas. O monitoramento desse padrão é uma prática comum mesmo após a implementação, pois algumas dinâmicas de interação surgem do comportamento do usuário que não está presente nos dados de treinamento. Estilo de comunicação, complexidade do idioma e padrões de tempo podem indicar informações demográficas. Um agente que trata estilos de comunicação formais de modo diferente de estilos casual pode inadvertidamente discriminar com base em histórico cultural, nível de instrução ou status de idioma nativo.

Monitore interações do agente entre grupos demográficos para obter consistência de comportamento. Analise a duração da resposta, o nível de detalhes, os marcadores de cortesia e a qualidade da solução estratificados por características do usuário. As discrepâncias sugerem um viés de interação que justificam investigação.

- **Amplificação do loop de feedback:** Os agentes que influenciam seus próprios dados de treinamento futuros criam um viés de autoaprimoramento. Por exemplo, um agente de roteamento que atribui menos oportunidades de alto valor a determinados territórios de vendas gera menos dados de sucesso para esses territórios. Isso, por sua vez, reduz a probabilidade de sucesso prevista, o que reduz ainda mais o roteamento de oportunidades futuras para eles. Sem intervenção, esse viés inicial se compõe ao longo do tempo.

Detecte loops de feedback monitorando alterações de distribuição de decisão ao longo do tempo. Quando determinados grupos demográficos recebem sistematicamente menos resultados positivos, investigue se as decisões do agente estão criando a discrepância que justifica futuras decisões adversas. Divida loops por meio da revisão humana de casos de ponta e do reequilibrio periódico.

### Orquestração multifator e composição de viés

Quando vários agentes Agentforce trabalham juntos em cadeias de orquestração, o viés de um agente se torna entrada para agentes a jusante, criando efeitos de composição onde pequenos vieses iniciais se amplificam em resultados discriminatórios significativos.

- **Cadeias sequenciais de agentes:** Quando a saída do Agente A se torna a entrada do Agente B, há o risco de que as decisões com viés do Agente A restrinjam as opções do Agente B de maneiras que perpetuam ou amplificam a discriminação.

Considere uma orquestração de qualificação de lead:

1. Investigação Agente coleta Inteligência do cliente de fontes web e histórico de CRM.
2. O Agente de pontuação atribui uma pontuação de lead com base nas descobertas do Agente de pesquisa.
3. O agente de roteamento atribui lead a território com base na pontuação.
4. O Agente de engajamento personaliza o alcance com base em todas as saídas anteriores do agente.

Quando o agente de pesquisa recupera sistematicamente dados menos abrangentes para determinados dados demográficos do cliente (devido a lacunas de dados de treinamento ou viés de recuperação), o agente de pontuação interpreta informações incompletas como sinais negativos. O agente de roteamento então é atribuído a territórios de prioridade menor, e o agente de engajamento fornece alcance menos personalizado. O efeito de composição cria disparidades de qualidade de serviço que excedem muito o viés de qualquer agente individual.

- **Consenso paralelo entre agentes:** Os padrões em que vários agentes analisam de modo independente a mesma entrada e os resultados são agregados fornecem oportunidades de amplificação de viés quando os agentes compartilham dados de treinamento ou modelos de base.

Se cinco agentes pontuarem um lead de modo independente, mas todos compartilharem dados de treinamento com viés ou vieses do modelo de base, o consenso não corrige o viés, apenas o valida. "Cinco agentes concordaram" oferece falsa confiança em resultados discriminatórios quando todos os cinco compartilham o mesmo viés sistemático.

**Estratégias de mitigação para viés de orquestração:**

- **Auditoria de saída do agente em cada estágio:** Registre entradas e saídas completas para cada agente em cadeias de orquestração. Quando o viés é detectado nos resultados finais, rastreie para trás na cadeia para identificar qual agente introduziu o viés e em que estágio a ampliação ocorreu.

Crie painéis do CRM Analytics que mostrem distribuições de decisão em cada estágio da orquestração divididas por demografia. Identifique onde nas cadeias as disparidades surgem ou se expandem.

- **Diversidade em treinamento e instrução de agentes -** Diversidade reduz os erros correlacionados, reduzindo a probabilidade de amplificação de viés. Ao usar padrões de consenso de vários agentes, maximize a diversidade:
- Diferentes modelos de base quando comercialmente viáveis e com suporte, como por meio de configurações de Traga seu próprio LLM (BYOLLM)
- Diferentes origens de recuperação entre agentes
- Diferentes abordagens de engenharia de prompts
- Diferentes calibrações de limite de confiança
- **Revisão humana em pontos de inflexão:** Identifique estágios na orquestração em que as decisões limitam significativamente as opções a jusante. Insira revisão humana nesses pontos de inflexão mesmo que a confiança do agente individual seja alta. A orquestração cria efeitos emergentes que as pontuações de confiança do agente individuais não capturam.
- **Medidas de imparcialidade por estágio de orquestração:** Não meça apenas a imparcialidade dos resultados finais. Calcule a paridade demográfica, a igualdade de oportunidades e o impacto distinto em cada estágio da cadeia.

Se o Estágio 1 mostrar 90% de paridade demográfica, o Estágio 2 mostrará 85%, o Estágio 3 mostrará 78% e o Estágio 4 mostrará 70%, cada estágio parecerá aceitável em isolamento, mas comporá uma disparidade final inaceitável. As métricas no estágio capturam a composição antes de produzir resultados discriminatórios.

- **Disparadores para falhas de orquestração -** Configure a lógica de orquestração para parar e escalar para humanos quando:
- Qualquer confiança do agente fica abaixo do limite mesmo que os agentes a jusante estejam confiantes
- A distribuição de saída muda significativamente entre os estágios da orquestração
- A cadeia de decisão encontra dados não representados em conjuntos de treinamento ou validação
- O usuário explicitamente pergunta ou desafia decisões intermediárias

A orquestração com vários agentes habilita o raciocínio sofisticado, mas cria cadeias de decisão opacas em que a responsabilidade difusa e os compostos de viés. A atenção arquitetônica ao monitoramento de equidade no estágio e à supervisão humana estratégica impedem que a orquestração se torne uma máquina de amplificação de viés.

### Métricas de fairness para decisões do agente

Antes de implantar um agente Agentforce tomando decisões consequentes sobre os usuários, calcule métricas de equidade entre os grupos demográficos. Torne a avaliação de justiça um gateway de implementação obrigatório equivalente em autoridade à revisão de segurança.

- **Paridade demográfica:** As taxas de resultados positivos devem ser aproximadamente iguais entre os grupos demográficos protegidos. Se um agente aprovar solicitações de serviço para o Grupo A com uma taxa de 60%, mas o Grupo B com uma taxa de 40%, a paridade demográfica será violada. A paridade demográfica é adequada quando não há motivo legítimo para diferenças de taxa de resultado entre grupos.

Calcule a paridade demográfica dividindo a população em segmentos demográficos, medindo as taxas de resultados positivos por segmento e comparando as taxas entre segmentos. Documente lacunas de paridade com aprovadores nomeados e raciocínio.

- **Igualdade de oportunidades:** As taxas de positivos verdadeiros permanecem comparáveis entre os grupos. Os agentes identificam indivíduos qualificados igualmente bem, independentemente das características demográficas. Um modelo preditivo reconhece solicitantes credíveis a taxas semelhantes entre grupos protegidos quando a credibilidade subjacente é semelhante.

A igualdade de oportunidades costuma ser a métrica mais adequada do que a paridade demográfica para decisões sobre qualificações individuais, em que as taxas de base podem diferir legítimamente. Monitore se os agentes esquecem sistematicamente candidatos qualificados de grupos subrepresentados. Se ainda houver discrepâncias após a mitigação, talvez o agente não seja adequado para esse caso de uso.

- **Cotas igualizadas:** As taxas de positivos verdadeiros e as taxas de positivos falsos são iguais entre os grupos. Essa é uma definição rígida que restringe as taxas de positivos verdadeiros e positivos falsos em todas as demografias. Otimizações igualizadas impedem que oportunidades perdidas se concentrem em grupos específicos e acusações falsas se concentrem em grupos específicos.

Alcançar odds igualizadas geralmente requer limites de decisão separados por grupo demográfico. Nos Estados Unidos, para decisões relacionadas ao emprego, o ajuste de pontuações ou a fixação de pontuações de corte diferentes por classe protegida é proibido por [Título VII](https://www.eeoc.gov/statutes/title-vii-civil-rights-act-1964) (Lei de Direitos Civis de 1964), portanto, não pode ser perseguido uma igualdade de probabilidades dessa forma na contratação. Em outros contextos e em outras jurisdições, ele gera dúvidas legais sobre tratamento diferencial explícito, portanto, consulte um consultor jurídico antes de implementar limites específicos do grupo.

- **Proporção de impacto distinta:** A [regra de quatro quintos](https://www.eeoc.gov/laws/guidance/uniform-guidelines-employee-selection-procedures) prevê um limiar de triagem: Se qualquer grupo receber resultados positivos com menos de 80% da taxa do grupo com melhor desempenho, investigue se há viés. Uma proporção de 75% (por exemplo, uma taxa de aprovação de 45% versus uma taxa de aprovação de 60%) fica abaixo do limite de quatro quintos e indica uma possível discriminação que requer justificativa ou mitigação.

Análise de impacto distinta é padrão na lei de emprego e cada vez mais aplicada a sistemas de IA. Quando as rações estão abaixo de 80%, as etapas de investigação e remediação de documentos; quando a remediação não aumenta a proporção, as equipes podem concluir que o caso de uso não é adequado.

- **Justiça individual:** Indivíduos semelhantes recebem previsões semelhantes independentemente da associação ao grupo. Dois clientes com credibilidade, histórico de compra e engajamento idênticos recebem recomendações de limite de crédito semelhantes, independentemente das diferenças demográficas.

A imparcialidade individual é importante filosoficamente, mas operacionalmente desafiadora, pois a "semelhança" é subjetiva e dependente do contexto. Use a fairness individual como um princípio de design que guia a seleção e o teste de recursos em vez de uma restrição matemática rígida.

### Capturar dados para detecção de viés

Dois recursos de plataforma capturam dados para detecção de viés. A Camada de Trust do Einstein registra uma trilha de auditoria de IA generativa para cada interação do Agentforce: os avisos enviados ao modelo, as respostas retornadas, as fontes de fundamentação utilizadas e sinais Trust, como pontuações de toxicidade. O Rastreamento de sessão do Agentforce registra o raciocínio passo a passo por trás de cada decisão. Juntos, eles fornecem dados que dão suporte à detecção de viés e ao monitoramento de equidade; a interpretação desses dados é trabalho humano e geralmente requer revisores treinados e tempo dedicado.

- **Registro de resposta:** A Camada Trust registra os avisos, as respostas do modelo e os sinais Trust para cada interação generativa. Use esses dados para analisar distribuições de previsão entre grupos demográficos. Crie painéis do CRM Analytics que comparem taxas de aprovação, padrões de recomendação e pontuações de risco por segmento de cliente.

**Caixa de Trust da consulta registra regularmente**: Use o seguinte aviso: "Mostre-me todas as previsões de oportunidade de alto valor nos últimos 30 dias agrupadas por setor do cliente, região e tamanho da conta. As distribuições de previsão são consistentes entre segmentos ou determinados segmentos têm pontuação sistemática maior/menor?"

- **Captura de rastreamento razoável:** Para agentes do Agentforce, o Rastreamento de sessão do Agentforce registra como o agente chegou à decisão, enquanto a trilha de auditoria da Camada de Trust captura avisos, respostas e origens de fundamentação, incluindo quais artigos do Knowledge e registros do Salesforce foram recuperados. Revise quando os usuários relatam viés para entender quais fontes de dados, padrões de recuperação ou etapas de raciocínio podem ter introduzido viés.

Os rascunhos de fundamento tornam as auditorias de fairness pós-hoc mais granulares e fáceis de realizar do que com sistemas tradicionais. Amostra de 100 decisões do agente estratificadas por grupo demográfico e faça com que os revisores avaliem se a qualidade do raciocínio é comparável entre os grupos.

- **Detecção de anomalia:** Configure alertas quando os padrões de decisão do agente se desviarem significativamente da linha de base. Se as taxas de aprovação para um segmento de cliente específico caírem 20% semanalmente, acione a investigação. Mudanças súbitas de distribuição podem indicar Problemas de qualidade dos dados, desvio do modelo ou viés emergente que requer atenção imediata.

**Criar monitoramento personalizado para alertar sobre sinais de imparcialidade:** "Notifique quando a duração média da conversa do agente de serviço Agentforce para qualquer segmento de cliente exceder 1,5x a média geral por três dias consecutivos." Diferenças de comprimento podem indicar que determinados grupos recebem um serviço menos eficaz.

- **Modelos de painel de equidade:** Crie modelos de painel do CRM Analytics reutilizáveis que rastreiam métricas de equidade para casos de uso comuns do agente. Inclua cálculos de paridade demográfica, métricas de oportunidades iguais, proporções de impacto diferentes e gráficos de tendência mostrando a evolução da métrica ao longo do tempo. Compartilhe modelos entre equipes de desenvolvimento do agente padronizando o monitoramento de equidade.

### Estratégias de mitigação de viés

Quando o viés é detectado, aplique a mitigação no estágio adequado com base na causa raiz.

- **Intervenções de pré-processamento de dados:** Corrija o viés no nível de dados antes do treinamento do agente ou da indexação RAG. Exemplo de grupos demográficos subrepresentados nos dados de treinamento garantindo uma representação equilibrada. Sinta dados adicionais para grupos subrepresentados usando técnicas como Técnica de sobreamostragem de minoria sintética (SMOTE) quando os dados reais forem insuficientes. Observe que o SMOTE interpola recursos numéricos tabulares, portanto, ele se aplica a dados de treinamento de CRM estruturados, não ao texto não estruturado usado para a fundamentação do RAG.

Audite os dados do Salesforce CRM quanto a lacunas demográficas antes de usá-los para treinamento de modelo. Se os dados de oportunidade históricos sobrerepresentarem determinados tipos de cliente, reequilibre os conjuntos de treinamento ou use pesos de amostragem para evitar que os agentes aprendam essa sobrerepresentação como um sinal de decisão.

- **Confirações de algoritmo de processamento:** Aplique restrições de equidade durante o treinamento de modelo que sejam otimizadas para precisão e equidade simultaneamente. Isso pode reduzir a precisão bruta em 2-3% enquanto melhora drasticamente a imparcialidade entre os grupos. Quando você controla o treinamento de modelo, o treinamento restrito à justiça costuma ser a abordagem de mitigação mais eficaz.

Para agentes Agentforce que usam modelos de base em que não é possível modificar o treinamento, restrinja o comportamento do agente por meio de avisos do sistema: "Tratar todas as demografias do cliente com o mesmo profissionalismo e detalhes. Forneça explicações de comprimento e qualidade comparáveis, independentemente do estilo ou do segundo plano de comunicação do cliente."

- **Ajustamento do limiar pós-processamento:** Quando for legal, ajustar limites de decisão por grupo demográfico poderá igualar as taxas de resultado após o treinamento do modelo. Por exemplo, um agente de aprovação pode aplicar um limite de confiança de 80% para um grupo e um limite de 75% para outro para compensar o viés do modelo subjacente. A lei anti-discriminação restringe fortemente essa técnica e algumas jurisdições a proíbem diretamente para determinadas decisões (consulte abaixo).

O ajuste do limite é controverso porque trata explicitamente os grupos de maneira diferente, e a lei anti-discriminação em muitas jurisdições o restringe ou proíbe. Nos Estados Unidos, para decisões relacionadas ao emprego, é estritamente proibido: O Título VII (Lei de direitos civis de 1964) proíbe o ajuste de pontuações ou o uso de pontuações de corte diferentes por classe protegida, e nenhuma quantidade de justificativa documentada torna a prática legal. Outras jurisdições impõem suas próprias restrições, portanto, confirme as regras que se aplicam aos seus usuários. Quando a prática for permitida, documente a justificativa legal ao implementar limites específicos do grupo e valide se os limites melhoram a equidade sem criar outros efeitos discriminatórios.

- **Detecção e remoção de recurso de proxy:** Identifique recursos que se correlacionam com características protegidas e servem como mecanismos de discriminação indiretos. Os proxies comuns incluem:
- Proxy de **código zip** para raça, etnia e nível de renda
- **Padrões de nome** proxy para gênero e etnia
- Proxy de **temporização de comunicação** para religião e responsabilidades de cuidado
- Proxy de **tipo de dispositivo** para nível de renda
- **Atribuição de território** pode servir para a composição demográfica

Calcule coeficientes de correlação entre todos os recursos do modelo e características protegidas. Para recursos altamente correlacionados, avalie se um valor preditivo legítimo justifica a inclusão ou se recursos alternativos podem fornecer uma previsão semelhante sem efeitos de proxy.

## Supervisão humana para decisões do agente

Agentes Agentforce podem operar com supervisão humana projetada para tornar a revisão substancial em vez de nominal. O nível de supervisão adequado depende de interesses de decisão, reversibilidade e requisitos regulatórios.

### Humano no loop para alto nível

Encaminhe decisões consequenciais pela revisão humana antes da execução. Se uma decisão é de alto nível o suficiente para justificar revisão humana é uma estimativa baseada em risco: ponderar a gravidade do possível dano e a probabilidade de que o dano ocorra. As decisões consequentes geralmente surgem dentro de domínios regulamentados, como saúde, serviços financeiros e o setor público, mas também fora deles. Os contextos comuns de alta participação incluem:

- **Decisões de emprego** \- Contratação, promoção, demissão, remuneração, revisões de desempenho
- **Serviços financeiros e de crédito** \- Aprovações de crédito, alterações de limites, fechamento de contas, preços
- **Saúde** \- Sugestões de diagnóstico, recomendações de tratamento, decisões de cobertura
- **Direitos legais** \- Interpretação de contratos, resolução de litígios, acesso a serviços
- **Housing** \- Verificação de locatários, aprovações de locação, recomendações de despejo

Crie agentes Agentforce nesses contextos para analisar, recomendar e preparar decisões, exigindo aprovação humana antes da execução. Posicione os agentes como ferramentas de suporte de decisão que aumentam o julgamento humano, não como tomadores de decisão autônomos que substituem os humanos.

### Escalonamento baseado em confiança

Configure limites de confiança que acionam revisão humana com base na incerteza do agente:

- **Alta confiança (>90%)** \- Agente prossegue de forma autónoma com registro de auditoria completo
- **Confiança moderada (70-90%)** \- Agente recomenda revisão humana antes de agir
- **Baixa confiança (<70%)** \- Agente desvia totalmente para humanos com resumo de contexto

Calibre limites usando dados de produção. Uma previsão de "confiança de 70%" é bem-sucedida aproximadamente 70% do tempo quando validada. Pontuações de confiança mal calibradas minam a Trust nos mecanismos de escalação.

Teste a calibração amostrando as decisões do agente em cada faixa de confiança e calculando as taxas de sucesso reais. Se as decisões de "alta confiança" forem bem-sucedidas apenas 75% do tempo, recalibre os limites ou melhore a estimativa de confiança do modelo.

### Escalonamento com prazo definido

Se o Agentforce não puder resolver uma solicitação dentro dos limites definidos, escale para humanos. Verificar se o destino da escalação tem capacidade de ajuda – o roteamento para filas sobrecarregadas não reduz o dano.

Definir acionadores de escalação:

- **Tornas de conversa** – Após 5-7 voltas sem resolução, escale
- **Tempo decorrido** – Após 10 minutos sem resolução, escale
- **Sentiment do usuário** – Quando o usuário expressa frustração, escale
- **Detecção de repetição** – Quando o agente repete a mesma resposta, escale

Configure o Omni-Channel para rotear casos escalonados para filas baseadas em habilidades adequadas com contexto de conversa completo. Treine os agentes humanos para lidar com escalonamentos de maneira eficiente sem exigir que os usuários repitam as informações já fornecidas ao agente.

### Substituir mecanismos por racionalidade

Permita que pessoas autorizadas substituam qualquer decisão da Agentforce a qualquer momento com uma justificação documentada. As substituições têm várias finalidades:

- **Correção de erro:** Os humanos corrigem erros do agente que prejudicariam os usuários ou violariam a política. A funcionalidade de substituição fornece uma válvula de segurança para sistemas autônomos que operam em ambientes complexos em que casos de ponta são inevitáveis.
- **Detecção de bias:** Se os humanos substituírem denúncias do Agentforce com mais frequência para determinados dados demográficos do que outros, investigue ambas as possibilidades: o agente pode estar sistematicamente desfavorecendo o grupo e os humanos podem estar corrigi-lo ou os substitutos podem estar introduzindo um novo viés. O primeiro padrão aponta para revisar o agente; o segundo para treinamento do revisor.
- **Melhoramento do agente:** Substituições com racionalização se tornam dados de treinamento para melhoria do agente. Amostra de decisões substituídas e analise por que os humanos discordaram dos agentes. Incorpore padrões de substituição ao refinamento imediato ou ao treinamento de modelo.
- **Responsabilidade:** Substituições atribuem responsabilidade. A substituição humana de uma decisão do agente assume a responsabilidade pelos resultados dessa decisão. A responsabilidade clara impede a difusão de responsabilidade quando todos presumem que a IA é responsável e ninguém assume a responsabilidade.

### Atribuição de responsabilidade

Atribua responsabilidade antes da implantação, não após incidentes:

- **Proprietário do modelo:** O lead da ciência de dados é responsável pela fairness, precisão e comportamento do modelo. Aprova implantações, responde a alertas de equidade e autoriza atualizações. O proprietário do modelo é um indivíduo nomeado documentado em registros de decisão de arquitetura.
- **Proprietário da decisão:** Proprietário do produto responsável por escolher implementar IA para casos de uso específicos e pelo impacto real sobre os clientes. O proprietário da decisão não pode delegar a responsabilidade a sistemas de IA.
- **Autoridade de recurso:** O comitê de análise de ética ou a equipe designada lida com apelos de usuários que acreditam que as decisões do agente foram injustas. Os processos de recurso devem ser acessíveis, oportunos e capacitados para reverter as decisões do agente.
- **Autoridade de auditoria:** A equipe de conformidade que realiza auditorias periódicas que validam os agentes opera dentro dos parâmetros de fairness e pode suspender os agentes com falha nos padrões aguardando a remediação.

Documente todos os papéis com nomes, não apenas títulos, garantindo que a responsabilidade persista durante as alterações organizacionais.

## Transparência e capacidade de explicação

Quando agentes Agentforce tomam decisões que afetam os usuários, esses usuários merecem explicações compreensíveis proporcionadas ao impacto da decisão.

### Níveis de explicação

Arquite várias camadas de explicação atendendo a diferentes públicos:

- **Explicações voltadas para o usuário:** Raciocínio de linguagem simples compreensível sem conhecimento técnico. "Sua solicitação de serviço requer aprovação do gerente porque o valor solicitado (US$ 12.000) excede seu limite de autorização (US$ 10.000). A aprovação do gerente geralmente é concluída em 24 horas ou dentro do seu contrato de nível de serviço (SLA) acordado."
- **Explicações de negócios:** Os usuários operacionais veem os principais fatores de decisão com o contexto de negócios. "Pontuação de lead: 73/100\. Principais fatores positivos: Tamanho da empresa (500 funcionários), Engajamento do site ativo (12 visitas em 30 dias), Correspondência do setor (SaaS). Principais fatores negativos: Sem engajamento de MQL, região de fora do destino."
- **Explicações técnicas:** Os cientistas de dados veem os detalhes do modelo: pesos de recurso, calibração de confiança, versão do modelo, data de treinamento, distribuições de entrada. As explicações técnicas dão suporte a investigações de depuração e viés.
- **Explicações de auditoria:** As equipes de conformidade veem rastreamentos de decisão completos: versão do modelo, valores de entrada exatos no momento da decisão, todas as fontes de dados consultadas, rastreamento de raciocínio, estado de configuração. As explicações de auditoria dão suporte a investigações regulatórias e auditorias de imparcialidade que exigem reconstrução precisa.

### Rastreamentos de justificativa e trilhas de auditoria

O Rastreamento de sessão do Agentforce registra o raciocínio passo a passo por trás das decisões do agente, enquanto a Camada do Trust do Einstein captura a trilha de auditoria de solicitação e resposta, incluindo fontes de fundamentação. Juntos, eles permitem que você forneça transparência nos níveis de detalhes adequados:

- **Transparência em tempo real:** Quando a Agentforce tomar uma decisão, exiba o raciocínio resumido aos usuários: "Recomendi o Produto A com base em seu histórico de compras (3 compras semelhantes), promoção atual (20% de desconto) e disponibilidade de inventário (em estoque, envios amanhã)."
- **Explicação detalhada sob demanda:** Forneça "Por que você recomendou isso?" link que permite aos usuários visualizar o raciocínio completo, incluindo todos os artigos do Knowledge recuperados, registros do Salesforce consultados e lógica de decisão. Explicações detalhadas criam Trust e permitem que os usuários identifiquem erros ou vieses.
- **Reconstrução histórica:** Quando os usuários desafiarem decisões anteriores semanas ou meses depois, recupere os rastreamentos de raciocínio da sessão e o histórico de auditoria da Camada de Trust, permitindo a explicação precisa das decisões históricas. A reconstrução histórica dá suporte a recursos e investigações regulatórias.
- **Análise de padrão agregado:** Os rastreamentos de raciocínio de amostra estratificados por grupos demográficos para analisar se a qualidade da decisão é consistente. Revise 100 rastreamentos de cada segmento de cliente e avalie se a profundidade do raciocínio, a qualidade da origem e a lógica são comparáveis entre os grupos.

### Comunicação de confiança

Exiba a confiança da previsão em termos adequados ao usuário evitando pontuações de probabilidade brutas que os usuários interpretam incorretamente.

Em vez de "confiança de 73%", comunique a confiança como:

- **Alta confiança** – "Estou confiante de que esta recomendação é apropriada com base em casos semelhantes"
- Confiança **moderada** – "Essa recomendação provavelmente é apropriada, mas recomenda-se a revisão do gerente"
- **Boa confiança** – "Esta situação é incomum. Estou escalando para um especialista que pode fornecer orientação melhor."

Explique o que o nível de confiança significa para a confiabilidade: "As recomendações de alta confiança estão corretas aproximadamente 95% do tempo com base na validação histórica."

Para decisões moderadas ou de baixa confiança, explique qual revisão adicional ocorrerá: "Como essa solicitação fica fora de nossos parâmetros padrão, ela será revisada por um especialista sênior com aprovação normalmente concluída dentro de 24 horas ou dentro do seu contrato de nível de serviço (SLA) acordado."

### Explicações contrafatuais

Quando apropriado, mostre aos usuários o que alteraria o resultado. Os contrfatuais capacitam os usuários a melhorar os resultados por meio de ações específicas, em vez de apenas informá-los sobre decisões já tomadas.

Por exemplo: "Sua pontuação de lead aumentaria com informações de emprego verificadas (+8 pontos) e referências de crédito adicionais (+5 pontos). Fornecer essa documentação levaria sua solicitação para a fila de revisão de prioridade."

Os contrfatuais são mecanismos eficientes de transparência, mas exigem um design cuidadoso. Evite fornecer contrafatalidades que incentivem o uso do sistema ou que revelem inadvertidamente características protegidas como fatores de decisão. "Sua solicitação pontuaria mais se você fosse 10 anos mais novo" é discriminação ilegal, não transparência útil.

### Divulgação de IA

Em algumas jurisdições, a divulgação clara de que os usuários estão interagindo com um bot é um requisito legal, não apenas uma prática recomendada de design. Indique claramente quando os usuários interagem com agentes Agentforce em vez de agentes humanos. A divulgação deve ser proeminente e contínua, não ocultada em termos de serviço ou mostrada apenas uma vez no início da interação.

Exibir indicadores visuais persistentes:

- Avatar do agente marcado claramente como "Assistente de IA"
- Cabeçalho mostrando "Você está conversando com um agente de serviço Agentforce"
- Opção para "Conectar-se ao agente humano" visível em toda a conversa

A divulgação respeita a autonomia do usuário habilitando uma escolha informada sobre o modo de interação. Os usuários que preferem interação humana devem ter essa opção sem fricção ou penalidades de qualidade do serviço.

## Responsabilidade algorítmica

Os recursos da plataforma Salesforce, como Monitoramento de evento e Trilha de auditoria de campo, que antecedem a IA agente, estendem a responsabilidade algorítmica às decisões que os agentes individuais tomam.

### Trilhas de auditoria imutáveis

- **Monitoramento de evento para ações do agente:** O Monitoramento de evento captura o acesso de dados do agente, as chamadas à API e as alterações do sistema com a integridade controlada pelo Salesforce. Registre o Monitoramento de evento de streaming para SIEM externo para retenção de longo prazo e comprovação de adulteração atendendo aos requisitos regulatórios para decisões consequentes.

Configure o Monitoramento de evento para rastrear:

- Logs de evento de API mostrando interações do sistema do agente
- Eventos de login para contas de serviço do agente
- Relatar exportações quando os agentes acessam dados em massa
- **Trilha de auditoria de campo para dados influenciados por IA:** O histórico de campo padrão retém as alterações de dados por 18 meses (24 meses por meio da API). A Trilha de auditoria de campo permite que você mantenha o histórico de campo indefinidamente, arquivando-o após até 18 meses, então retendo os dados arquivados até que você os exclua, oferecendo suporte a auditorias de imparcialidade de longo prazo e investigações regulatórias. Habilite a Trilha de auditoria de campo nos objetos que armazenam ou são influenciados por decisões do agente, escolhendo entre os objetos padrão que a Trilha de auditoria de campo oferece suporte, além de qualquer objeto personalizado com rastreamento de histórico de campo habilitado (até 200 campos por objeto).

Para decisões de crédito, decisões de emprego e outros casos de uso de alta participação, a retenção de vários anos pode ser um requisito regulatório. Os períodos de retenção variam de acordo com o regime. Confirme o requisito aplicável para seu caso de uso.

- **Monitoramento de evento Shield para as apostas mais altas:** O Monitoramento de evento Shield oferece recursos de auditoria aprimorados com campos de evento estruturados e integração com ferramentas de relatório de conformidade. Os dados do Arquivo de registro de evento são retidos por um ano por padrão para clientes do Monitoramento de evento e do Shield. Use o Shield para decisões do agente de maior interesse em que a integridade da trilha de auditoria seja crítica.

### Recurso de reconstrução de decisão

Armazene informações suficientes para reconstruir qualquer decisão histórica do agente com precisão:

- **Versão do modelo:** Registre qual versão do modelo (modelo de base, versão de prompt, ID de modelo ajustado) tomou cada decisão. As versões do modelo mudam com frequência e produzem saídas diferentes. O rastreamento de versão preciso habilita a análise da causa raiz quando o viés é descoberto.
- **Valores de recurso de entrada:** Armazene valores de entrada exatos no momento da decisão, não valores atuais que podem ter mudado. Os instantâneos de entrada permitem que você teste se uma decisão seria diferente com os dados atuais ou confirme se a decisão original estava correta com as informações disponíveis no momento.
- **Estado de configuração:** Registre limites, regras de negócios e configurações de parâmetro ativas no momento da decisão. Alterações de configuração afetam os resultados. O histórico de configuração permite determinar se o desvio de decisão reflete alterações de modelo ou alterações de configuração.
- **Contexto ambiental:** Capture o contexto relevante: identidade do usuário, carimbo de data e hora, histórico da conversa, contexto da sessão. O contexto afeta o comportamento do agente e deve ser preservado para reconstrução precisa.

### Monitoramento de imparcialidade contínuo

A detecção de viés deve ser contínua, não uma validação única antes da implementação. Os agentes evoluem por meio de atualizações de prompts, alterações de versão do modelo de base e distribuições de dados de turno.

- **Painéis de métricas de equidade:** Crie painéis do CRM Analytics que rastreiam métricas de equidade de logs da Camada de Trust do Einstein. Monitore a paridade demográfica, a igualdade de oportunidades e as proporções de impacto diferentes continuamente. Configure alertas quando as métricas violarem limites definidos.

Crie um painel mostrando:

- Distribuição de decisão por segmentos demográficos do cliente (gráficos de barras)
- Métricas de imparcialidade ao longo do tempo (linhas de tendência com limites de alerta)
- Cálculos de proporção de impacto separados com indicador de regra de quatro quintos
- Principais preditores que contribuem para decisões, em que o modelo subjacente os expõe
- Taxa de substituição por grupo demográfico
- **Detecção de turno de distribuição:** Monitore as distribuições de entrada do agente para alterações que indicam possíveis problemas de equidade. Se a composição demográfica dos usuários que recebem decisões do agente mudar significativamente da demografia de dados de treinamento, a fairness do modelo poderá ser reduzida.

Alerta quando as distribuições de entrada mudam: "A distribuição de segmentos de clientes para roteamento de lead do Agentforce mudou 15% para a Enterprise nos últimos 30 dias. Revise se a lógica de roteamento permanece justa para clientes SMB agora recebendo padrões de serviço diferentes."

- **Integração de feedback do usuário:** Permita que os usuários relatem viés percebido por meio de mecanismos acessíveis. Os relatórios do usuário detectam problemas qualitativos que as métricas quantitativas não têm.

Adicione a opção "Relatar preocupação" à interface de chat do Agentforce. Encaminhe relatórios para o painel de análise de ética com o contexto de conversa completo. Acompanhe relatórios em um objeto personalizado com um fluxo de trabalho de investigação obrigatório e resolução documentada.

### Suporte para auditoria externa

Projete arquiteturas do agente prevendo auditorias externas por reguladores, organizações de direitos civis ou clientes que exigem demonstrações de responsabilidade algorítmica.

- **Capacidades de exportação:** Crie uma funcionalidade de exportação que permita que as equipes de conformidade extraam conjuntos de dados de decisão completos com estratificação demográfica para análise por um auditor externo. Os exportadores devem respeitar as normas de privacidade de dados enquanto fornecem transparência suficiente para validação de equidade.
- **Documentação de auditoria:** Manter a documentação atual:
- Objetivo do agente e casos de uso pretendidos
- Dados demográficos de treinamento e limitações conhecidas
- Métricas de imparcialidade calculadas antes da implementação e na produção
- Estratégias de mitigação de viés aplicadas
- Configurações de supervisão humana
- Limites de alerta e abordagem de monitoramento
- Atribuições de responsabilidade (proprietário do modelo, proprietário da decisão, autoridade de recurso)
- **Avaliações de impacto algorítmico:** Antes de implantar agentes tomando decisões consequenciais, realize avaliações de impacto avaliando possíveis efeitos positivos e negativos entre grupos de partes interessadas. As avaliações de impacto demonstram a diligência adequada e o gerenciamento proativo de risco valorizado pelos reguladores.

## Consentimento e agência do usuário

Os usuários mantêm um controle significativo sobre como o Agentforce afeta sua experiência.

### Consentimento para interações do agente

- **Opt-in para agentes consequentes:** Os agentes que tomam decisões que afetam significativamente os usuários exigem adesão explícita em vez de estarem ativos por padrão. Os agentes de decisão de crédito, os agentes de triagem de emprego e os agentes de elegibilidade para serviço são ativados apenas após o consentimento dos usuários, com uma compreensão clara de como o agente os afetará.
- **Consentimento genérico:** Habilite o consentimento por caso de uso do agente em vez do consentimento de IA nulo. Um cliente pode consentir com agentes de serviço Agentforce enquanto recusa agentes de vendas Agentforce. A arquitetura que oferece suporte ao rastreamento de consentimento no nível do caso de uso é uma entrada; testes e auditoria periódica da lógica de imposição ajudam a confirmar que os portões de consentimento são mantidos na prática.
- **Consentimento dinâmico para novos recursos:** Ao implantar novos recursos do Agentforce que afetam os usuários existentes, proative a busca de consentimento para novos casos de uso em vez de confiar no consentimento original que não contemplava aplicativos específicos. Cada funcionalidade de agente materialmente nova que afeta os usuários aciona a verificação de consentimento com uma explicação clara.
- **Retirada do consentimento com efeito imediato:** Permita que os usuários retirem o consentimento a qualquer momento com a cessação imediata do processamento do agente. Retirar o consentimento deve ser tão fácil quanto concedê-lo, sem contatos de suporte ou processo burocrático necessário.

### Controlar o comportamento do agente

- **Gerenciamento de preferências:** Permitir que os usuários configurem o comportamento do agente dentro dos limites definidos:
  * Estilo de comunicação (explicativas concisas vs. detalhadas)
  * Nível de proatividade (responda apenas quando perguntado vs. sugerir proativamente)
  * Preferência de escalação (preferir resolução de IA versus preferir humanos rapidamente)

Armazenar preferências em campos personalizados de registro do usuário. Referenciar preferências em avisos do sistema do agente: "O usuário prefere explicações detalhadas. Forneça respostas abrangentes com raciocínio de suporte."

- **Handoff humano sob demanda:** Forneça a opção "Conectar-se com agente humano" persistente em todas as interações do Agentforce sem exigir que os usuários concluam interações com agentes ou expliquem por que eles preferem os seres humanos.

Configure o roteamento de transferência imediata: Quando o usuário seleciona "Agente humano", roteie para o Omni-Channel com contexto de conversa completo e sinalizador de prioridade indicando a preferência do usuário. Nenhuma penalidade de tempo de espera ou serviço degradado se aplica à escolha de interação humana.

- **Indicadores de transparência:** Marque claramente interações do agente com indicadores visuais persistentes que permitem que os usuários mantenham a consciência do modo de interação. Os usuários que se esquecem de interagir com agentes podem ter expectativas irrealistas ou perceber engano quando as limitações aparecem.

## Não discriminação no design do agente

Projete agentes que produzem resultados justos em grupos demográficos protegidos por meio de escolhas arquitetônicas intencionais.

### Independência característica protegida

Os agentes que tomam decisões consequenciais não devem discriminar com base em características protegidas (incluindo raça, gênero, idade, deficiência, religião, origem nacional ou orientação sexual), a menos que isso seja legalmente justificado para fins específicos, como acomodações para deficiência.

- **Auditoria de recurso:** Revise todas as fontes de dados usadas no raciocínio do agente para conteúdo de características protegido. Dados de CRM, segmentos do Data 360 e bases de Knowledge podem conter informações demográficas que os agentes não devem considerar para determinadas decisões.

Remova ou mascare características protegidas de entradas do agente quando essas características não forem legalmente justificadas para o tipo de decisão. Para decisões de crédito, exclua o status de deficiência, pois ele é irrelevante. Para solicitações de acomodação de deficiência, o status de deficiência é essencial e deve ser incluído.

- **Engenharia rápida para não discriminação:** Inclua instruções explícitas de não discriminação em avisos do sistema do agente:

"Você é um agente de serviço ao cliente. Trate todos os clientes com o mesmo profissionalismo, independentemente de seu nome, local, estilo de comunicação ou qualquer outra característica. Forneça recomendações de igual qualidade e detalhes a todos os clientes. Nunca faça pressuposições sobre os clientes com base nas características demográficas."

- **Teste com personalidades demográficas:** Antes da implantação da produção, teste os agentes com diversas personas que representam grupos protegidos. Gere solicitações idênticas variando apenas sinais demográficos (incluindo nomes sugerindo diferentes etnias, locais sugerindo diferentes regiões e estilos de comunicação sugerindo diferentes níveis de escolaridade).

Compare as respostas dos agentes em diferentes personas para qualidade, duração, profissionalismo e resultados. As diferenças indicam viés que requer mitigação.

### Equidade de qualidade do serviço

Monitore a qualidade do serviço Agentforce em todos os dados demográficos dos clientes, garantindo experiências comparáveis:

- **Taxa de resolução por segmento:** Calcule as taxas de resolução de primeiro contato estratificadas por segmento do cliente. Se os clientes Enterprise atingirem uma resolução de 75% e os clientes SMB atingirem uma resolução de 55%, investigue se a qualidade da base de Knowledge, o treinamento do agente ou as funcionalidades do produto diferem por segmento.
- **Qualidade da resposta por segmento:** Amostra as conversas do agente entre segmentos e faça com que os revisores avaliem a qualidade da resposta em dimensões consistentes: precisão, completude, profissionalismo, utilidade. O teste de confiabilidade entre avaliadores garante que os revisores apliquem padrões consistentes.
- **Taxa de escalação por segmento:** Acompanhe a frequência com que os agentes escalam para humanos estratificados por demografia do cliente. Taxas de escalação mais altas para determinados segmentos indicam que os agentes são menos eficazes para esses usuários, criando disparidades de qualidade do serviço.
- **Satisfação por segmento:** Pesquise usuários de todos os grupos demográficos e compare as pontuações de satisfação. A alta satisfação geral pode mascarar experiências ruins para grupos minoritários afogados pela satisfação da maioria.

### Acessibilidade em experiências do agente

As interfaces do Agentforce devem estar acessíveis a usuários com deficiência que atendam às normas [WCAG 2.2](https://www.w3.org/TR/WCAG22/) AA. Consulte o componente e as bibliotecas de padrões do [Salesforce Lightning Design System](https://www.lightningdesignsystem.com/2e1ef8501/p/355656-patterns) para obter componentes e padrões de design reutilizáveis e acessíveis do Agentforce. Esses padrões tornam as experiências dos agentes acessíveis, consistentes e fáceis de aprender.

- **Compatibilidade do leitor de tela:** Os componentes de mensagens do Lightning que fornecem interfaces de chat Agentforce incluem acessibilidade de linha de base quando usados conforme projetado. Implementações de chat personalizadas exigem implementação de acessibilidade manual:
- Estrutura HTML semântica com marcos adequados
- Regiões ativas do ARIA anunciando novas mensagens
- Navegação por teclado no histórico de mensagens
- Indicadores de foco claros em elementos interativos

Teste com a tecnologia auxiliar de leitor de tela JAWS, NVDA e VoiceOver ao longo do desenvolvimento, não apenas a leitura automatizada.

- **Acessibilidade cognitiva:** As respostas do agente usam linguagem simples para públicos gerais. Evite jargões e forneça glossários para termos técnicos inevitáveis. Estruture respostas longas com cabeçalhos e use listas com marcadores ou numeradas para ajudar na compreensão, quando apropriado.
- **Equidade linguística:** O Agentforce oferece suporte a vários idiomas por meio de recursos multilíngues do modelo de base. Validar a qualidade da resposta é comparável entre idiomas por meio da avaliação do locutor nativo, não apenas métricas automatizadas que não têm nuances culturais.

Para casos de uso críticos para os negócios que atendem populações de idiomas diversas, configure o gerenciamento específico de idiomas (variáveis de idioma, avisos localizados e filtragem de artigos do Knowledge por idioma) e valide a qualidade por idioma, em vez de depender apenas da transferência multilíngue do modelo de base, o que pode fornecer qualidade degradada para idiomas com menos recursos.

## Resumo: Roteiro de implementação de justiça

Implementar equidade para Agentforce em fases alinhadas à maturidade da implantação do agente.

**Fase 1: Fundação (antes de qualquer agente de produção)**

- Estabelecer o painel de análise de ética com a autoridade de imposição
- Atribuições de responsabilidade do documento (proprietário do modelo, proprietário da decisão, autoridade de recurso)
- Habilitar a captura de auditoria da Camada de Trust do Einstein
- Configurar o Monitoramento de evento para ações do agente
- Criar painéis de monitoramento de equidade de linha de base no CRM Analytics
- Defina os portões de implantação obrigatórios: auditoria de dados, métricas de imparcialidade, avaliação de impacto

**Fase 2: Primeiro agente de produção**

- Realizar uma avaliação de impacto abrangente para o caso de uso
- Dados de treinamento de auditoria/RAG para representação demográfica
- Calcular métricas de imparcialidade entre grupos demográficos
- Implementar padrão de supervisão humana (humano no ciclo, escalação de confiança ou limitado a tempo)
- Configurar o mecanismo de relatório de viés para usuários
- Versão do modelo de documento, configuração e abordagem de reconstrução de decisão

**Fase 3: Monitorização contínua**

- Monitore painéis de imparcialidade semanalmente, investigando violações de limite em 24 horas (ou o SLA de resposta acordado da sua organização)
- Realizar análise de padrão de substituição mensal identificando problemas sistemáticos
- Revise os relatórios de viés do usuário semanalmente com resultados de investigação documentados
- Realizar auditorias de imparcialidade abrangentes trimestrais para agentes de alta participação
- Atualize a documentação conforme os agentes evoluem por meio de atualizações de prompts ou alterações de modelo

**Fase 4: Escalonamento e governança**

- Criar modelos de painel de equidade reutilizáveis para tipos de agente comuns
- Criar ferramentas de reconstrução de decisão do agente habilitando o autoatendimento da equipe de conformidade
- Padronizar padrões de gerenciamento de consentimento em todos os novos agentes
- Implementar testes de regressão de equidade automatizados em pipelines de CI/CD
- Agendar auditorias de imparcialidade externas semestral por terceiros
- Manter o acompanhamento regulamentar e adaptar-se às obrigações ativas e emergentes, incluindo a [Lei UE de IA](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) (adopção progressiva até 2025-2027), leis estaduais e regulamentos setoriais

A imparcialidade é uma preocupação arquitetônica essencial para sistemas agentes na plataforma Salesforce. As organizações que projetam o Agentforce com equidade como uma preocupação arquitetônica de primeira classe se colocam à frente dos requisitos regulamentares enquanto criam soluções que todos os usuários podem Trust e usar de forma eficaz. As funcionalidades da plataforma existem. A pergunta é se os arquitetos os usarão.


<p align="center"><a href="https://docs.google.com/forms/d/e/1FAIpQLScacjCLn1mSuhkcjsaqqhDZv36Dw1R-LD8QV1k-i5s5mSjeXQ/viewform">Compartilhe seu feedback sobre o Framework bem-construído.</a></p>
