---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 26c6e79294de45bfc68059004fb9300362f8fbfa754456ff5e5c663634706db0
title: Excelência operacional
collection: architect
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/architect/next/pt-br/well-architected/guides/operational-excellence.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/operational-excellence.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 3b4dd759248c251b7e9a9681033e014a1cbb93de901db09fb121e5548fbfe5f8
products:
  - Estrutura bem arquitetada
  - Architect Site Content Repo
---
# Excelência operacional

<img style="width:100%;margin:1rem 0" src="https://architect.salesforce.com/ns-assets/well-architected/operational-excellence-banner.png" alt="Excelência operacional">

## Visão geral

As ótimas soluções do Salesforce não são criadas uma vez, são refinadas continuamente. Integre excelência operacional aos seus sistemas monitorando o desempenho das suas soluções e refinando o funcionamento para que elas proporcionem valor comercial de modo previsível e se recuperem rapidamente quando algo falha.

Negligenciar a excelência operacional tem consequências previsíveis para as soluções. Processos de implementação manual se tornam gargalos que tornam a entrega de recursos mais lenta e aumentam o risco de erros. A monitorização inadequada atrasa a detecção de incidentes até que os usuários relatem problemas, prolongando a duração do impacto e erodindo a Trust. A ausência de automação exige que as equipes de operações cresçam proporcionalmente à complexidade da solução, criando trajetórias de custo insustentáveis. Um trabalho em lote mal monitorado que falhe pode corromper dados ou processos a jusante antes que alguém o observe.

As soluções projetadas para excelência operacional permitem que as equipes observem o comportamento do sistema por meio de monitoramento abrangente, implementem alterações com segurança usando pipelines automatizados, respondam a incidentes de modo eficaz com procedimentos predefinidos e aprendam com a experiência operacional por meio de revisões impecáveis. Esses recursos se compõem ao longo do tempo. Equipes que investem cedo em bases operacionais fornecem recursos de modo mais rápido e confiável do que equipes que adiam preocupações operacionais até que problemas de produção obrigem o investimento reativo.

A excelência operacional se conecta a outros pilares arquitetônicos diretamente. A [fidelidade](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/reliability.html) depende do monitoramento que detecta falhas e da automação que permite uma recuperação rápida. O [Trust](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/trust.html) exige práticas seguras de ciclo de vida do desenvolvimento e trilhas de auditoria para mudanças operacionais. A otimização de recursos se beneficia de melhoria contínua informada pela telemetria operacional. A otimização de custo exige eficiência de implantação e automação que impeça o crescimento da despesa operacional. Juntos, esses pilares criam soluções que proporcionam valor de negócio contínuo com investimento operacional sustentável.

O Salesforce opera a infraestrutura: os servidores, o banco de dados, o tempo de execução e a rede. O que você opera é tudo o que é criado sobre ele: os metadados que definem sua solução, a configuração que controla seu comportamento, os dados que fluem por ela, as integrações que a conectam e os agentes que atuam dentro dela.

Essa divisão de responsabilidade forma cada decisão operacional que você toma. Embora o Salesforce garanta que a plataforma esteja disponível, de bom desempenho e segura, você deve projetar soluções observáveis, implantáveis, automatizáveis e recuperáveis. A arquitetura de vários locatários da plataforma significa que problemas operacionais em sua solução podem acionar limites de controlador que falham em transações individuais e bloqueios de linha ou contenção de recurso que se propagam em cascata em sua organização. Não é possível aumentar a capacidade de observação, a segurança da implementação ou a prontidão para incidentes após o fato sem esforço adicional ou retrabalho.

Neste guia, você aprenderá a projetar e implementar as práticas operacionais (monitoramento, automação de implantação, resposta a incidentes e melhoria contínua) que transformam as soluções do Salesforce em sistemas confiáveis e sustentáveis.

## Princípios de design

Use esses princípios para orientar suas decisões de arquitetura para excelência operacional na plataforma.

- **Evoluir com observabilidade.** Projete a observabilidade abrangente da versão inicial em vez de ajustar a instrumentação de modo reativo após o surgimento de problemas. Os sistemas observáveis revelam como eles se comportam de fato em condições reais, permitindo melhorias arquitetônicas orientadas por dados e diagnóstico rápido de problemas. A capacidade de observação é uma preocupação arquitetônica que forma o design de soluções desde o início: as decisões de instrumentação, monitoramento e coleta de telemetria afetam modelos de dados, padrões de integração e limites de componentes.

- **Padronizar os procedimentos operacionais.** Configuração de versão e procedimentos operacionais no controle de código-fonte junto com o código do aplicativo. As operações codificadas permitem implantações automatizadas do Salesforce DX, automação de atualização de sandbox e implantações de metadados que são executadas de forma consistente entre ambientes. O Knowledge tribal sobre a configuração da organização transforma-se em scripts executáveis que qualquer membro da equipe pode executar. Quando os procedimentos estão ativos no controle de versão, eles evoluem pelos mesmos ciclos de revisão e melhoria que os recursos do aplicativo, criando padrões operacionais reproduzíveis que reduzem significativamente o desvio de configuração. Implemente um Centro de excelência.

- **Abrace uma cultura DevOps.** Divida silos organizacionais entre equipes de desenvolvimento, operações e negócios. A responsabilidade compartilhada pelos resultados da solução substitui jogar o trabalho sobre os muros. A cultura DevOps reduz o atrito, acelera os loops de feedback e cria a responsabilidade pelo impacto operacional. Os arquitetos habilitam o DevOps por meio de opções de tecnologia que dão suporte à colaboração e por meio de advocacia organizacional que remove barreiras estruturais à responsabilidade compartilhada.

- **Automate para eficiência.** Automatize tarefas operacionais repetitivas para eliminar o trabalho manual, reduzir erros humanos e permitir que as operações sejam dimensionadas enquanto otimiza o custo e o uso de recursos. Operações manuais frequentes são bons candidatos para automação. Meça o valor da automação por meio de horas salvas, redução de erros e capacidade operacional criada.

- **Aprenda com todos os eventos operacionais.** Extraia o aprendizado organizacional de incidentes, anomalias de desempenho, quase falhas e operações bem-sucedidas. Os trabalhos de pós-morte inocentes focam melhorias do sistema, em vez de falhas individuais, criando segurança psicológica para avaliação honesta. A telemetria operacional revela padrões entre incidentes que permitem a prevenção proativa. A cultura de aprendizado transforma a experiência operacional em capacidade organizacional que se compõe ao longo do tempo.

## Operações de plataforma: O que o Salesforce gerencia

Entender o que o Salesforce opera ajuda você a concentrar os esforços de design operacional no que você controla. A plataforma lida com preocupações de infraestrutura que exigiriam equipes dedicadas em ambientes de TI tradicionais:

- **Confiabilidade e desempenho da infraestrutura:** O Salesforce monitora e mantém a capacidade do servidor, o desempenho do banco de dados, a disponibilidade de rede e os sistemas de armazenamento em todas as instâncias. O status da plataforma aparece em [status.salesforce.com](http://status.salesforce.com) com atualizações de incidentes em tempo real e janelas de manutenção planejadas.
- **Atualizações e correções da plataforma:** Três versões principais por ano (Spring, Summer, Winter) fornecem novos recursos, correções de segurança e melhorias de desempenho. O Salesforce gerencia o momento da versão, o suporte e a descontinuação da versão da API e o gerenciamento de alterações para alterações no nível da plataforma. Você testa sua solução com relação a versões em ambientes de sandbox antes da implantação de produção.
- **Gerenciamento de recursos de vários locatários:** Existem limites de controlador para manter a infraestrutura compartilhada justa. Como você está executando nos mesmos recursos que outros clientes, o Salesforce impõe limites em coisas como tempo de CPU, tamanho de heap, consultas Salesforce Object Query Language (SOQL), instruções de Data Manipulation Language (DML) e chamadas à API para que nenhum único locatário consuma capacidade excessiva. Embora o Salesforce rastreie o uso geral e permita que os clientes solicitem alocações mais altas para alguns limites (como chamadas à API) por meio de níveis de licenciamento, os limites do controlador do Apex por transação são fixados e aplicados da mesma maneira para todos.
- **Operações de segurança da plataforma principal:** As equipes de segurança do Salesforce monitoram ameaças, gerenciam a divulgação e o reparo de vulnerabilidades, mantêm as certificações de segurança e respondem a incidentes de segurança no nível da plataforma. Essa segurança fundamental cria a linha de base com base na qual você cria controles de segurança específicos da solução.
- **Recuperação de desastres e continuidade dos negócios:** O Salesforce mantém data centers distribuídos geograficamente, testa procedimentos de recuperação de desastres e mantém sistemas redundantes que permitem a alteração de falha sem ação do cliente. A recuperação no nível da plataforma acontece de forma transparente durante falhas de infraestrutura.

Essas operações de plataforma criam a base em que você cria. Você não provisionar servidores, corrigir bancos de dados ou projetar a recuperação de desastres para infraestrutura. No entanto, você continua responsável por tudo o que cria e configura com base nessa base.

## Operações de solução: O que você projeta e gerencia

O Modelo de responsabilidade compartilhada significa que você possui excelência operacional para tudo o que você cria no Salesforce. As operações de plataforma habilitam seu trabalho, mas não o substituem. Suas responsabilidades operacionais abrangem cinco áreas interconectadas:

### Observabilidade e monitoramento

A capacidade de observação é a capacidade de entender o estado interno do sistema de saídas externas. As soluções do Salesforce observáveis permitem que os operadores respondam perguntas sobre o comportamento do sistema, diagnostiquem falhas e validem hipóteses sem implantar uma nova instrumentação para cada investigação. A distinção entre monitoramento (responder a perguntas conhecidas com painéis predefinidos) e capacidade de observação (responder a perguntas arbitrárias com telemetria abrangente) é importante porque os sistemas de produção geram comportamentos inesperados que excedem o esperado durante o design.

#### Estrutura de capacidade de observação abrangente

Para soluções do Salesforce, a capacidade de observação abrange três tipos de sinal complementares adaptados ao modelo de vários locatários da plataforma:

- **Logs -** Capture eventos discretos com informações contextuais completas. O Monitoramento de evento fornece Arquivos de log de eventos que capturam chamadas à API, eventos de login, execução do Apex, consultas SOQL, páginas do Visualforce, páginas do Lightning e execuções de relatórios com contexto de solicitação, incluindo identidade do usuário, carimbo de data e hora, duração e resultado. Os registros respondem a perguntas como "Quais usuários tiveram esse erro?" e "O que mudou entre execuções bem-sucedidas e com falha?"
- **Medidas -** Medidas numéricas agregadas ao longo do tempo revelando tendências e padrões. As métricas incluem taxas de consumo de API, distribuições de tempo de CPU do Apex, taxas de sucesso de trabalho em lote, percentis de latência de integração e taxas de conclusão de fluxo de usuário. As métricas respondem a perguntas como "O desempenho está diminuindo ao longo do tempo?" e "Estamos se aproximando dos limites do controlador?"
- **Rastreamentos -** Mostrar caminhos de solicitação por sistemas distribuídos revelando fontes de latência e pontos de falha. Para soluções do Salesforce, os rastreamentos podem conectar chamadas de API síncronas a cadeias de processamento assíncronas, eventos de plataforma a execuções de assinante e solicitações de integração a respostas do sistema externo. Rastreia perguntas como "Onde a latência se acumula nesse fluxo?" e "Qual componente falhou nesse processo de várias etapas?"

Projeto para capacidade de observação da arquitetura inicial. Decisões sobre quais tipos de evento de Monitoramento de evento habilitar, como estruturar as cargas úteis de Evento de plataforma para visibilidade operacional, onde colocar pontos de verificação de integração e qual registro personalizado implementar moldam a operabilidade de longo prazo da solução. A retroajuste da capacidade de observação em soluções existentes exige alterações de instrumentação que afetam a maioria dos componentes e correm o risco de introduzir bugs durante o trabalho de melhoria operacional.

| Fase | Aspecto | Compromissos |
| :---- | :---- | :---- |
| **Lean Otimizado** — Alta velocidade de entrega com zero sobrecarga de configuração | Logs de monitoramento de evento de plataforma padrão e logs de erro nativos | Ajusta-se a implementações padrão. Conforme a complexidade aumenta, como operações assíncronas ou transações entre vários objetos, mais esforço é feito para unir informações desconectadas. |
| **Otimizada em escala** – reconhecimento de padrão, isolamento de limite e execução rastreável | Estruturas de registro personalizadas, ingestão padronizada de registro de evento em visualizações centralizadas e configuração de mecanismo de correlação exclusivo em eventos de plataforma, cargas úteis de integração e cadeias assíncronas | Detecta tendências de desempenho do sistema e o controlador limitam riscos de modo proativo e detecta o nó de falha na execução de várias etapas. Conforme a pegada se expande, é necessária uma disciplina de desenvolvedor consistente para integrar esses ganchos a cada novo ativo, afastando a largura de banda da entrega de recursos. |
| **Governação Otimizada** – observabilidade provável e responsável além das fronteiras | A telemetria é retida para uma obrigação definida, controlada pelo acesso e provável de adulteração, com residência de dados de registro e correlação entre organizações preservadas entre limites de conformidade e equipe | Produz o histórico de nível de auditoria e responde quem fez o que, quando e quem o viu. Requer orquestração contínua em equipes de engenharia distintas para preservar chaves e retenção, introduzindo uma sobrecarga de governança significativa. |

#### Funcionalidades de monitoramento de plataforma

O Salesforce fornece funcionalidades de monitoramento projetadas para fins específicos que os arquitetos devem projetar desde o início.

O **Monitoramento de evento** captura dados operacionais detalhados em toda a sua organização. Os tipos de evento incluem uso de API, atividade de login, eventos de logout, execução do Apex, consultas SOQL, carregamentos de página do Visualforce, visualizações de página do Lightning, execuções de relatórios, anexos de documento, transferências de conteúdo e eventos personalizados definidos. O Monitoramento de evento fornece a base para análise de segurança, otimização de desempenho, planejamento de capacidade e relatório de conformidade.

Habilite o Monitoramento de evento para ambientes de produção e estabeleça a exportação automatizada de Arquivos de log de evento para plataformas de agregação externas. A retenção nativa é limitada para a maioria dos tipos de evento, insuficiente para análise de tendência, planejamento de capacidade e requisitos de conformidade. A agregação externa habilita a análise histórica, a correlação com a telemetria corporativa de outros sistemas, a análise avançada e os períodos de retenção que correspondem aos requisitos regulatórios.

O **Proactive Monitoring** avalia continuamente sua organização quanto a riscos de desempenho e escalabilidade, alertando sobre sinais predefinidos antes que eles se tornem incidentes visíveis ao usuário. O Proactive Monitoring detecta padrões, incluindo picos de limite de solicitação de API que se aproximam da alocação diária, falhas de execução do Apex simultâneas que indicam contenção de recursos compartilhados, limites de linhas SOQL que se aproximam de limites de regulador e contenção de bloqueio de linha que sugere melhorias de design.

O Proactive Monitoring usa um conjunto de limites de alerta e aviso predefinidos gerenciados pelo Salesforce. Para organizações que precisam de mais visibilidade de desempenho e querem investigar linhas de base e tendências, o Centro de escala fornece análise de tempo de execução detalhada que abrange tempos limite de CPU, simultaneidade e bloqueios de linha, erros de limite do regulador e desempenho do banco de dados.

A **Detecção de dados** (requer Salesforce Shield) verifica campos de objeto padrão e personalizados para identificar, categorizar e remediar dados confidenciais (por exemplo, informações de identificação pessoal (PII)) em campos de texto, rich text e criptografados. Ele usa processamento de plataforma nativa com correspondência de padrão e regex personalizado para minimizar falsos positivos. Execute verificações recorrentes (semanal ou mensal) direcionadas a registros novos ou modificados, com exclusões para campos já classificados ou descontinuados.

Use as descobertas para promover a governança a jusante para atualizar classificações de conformidade, impor a Shield Platform Encryption, acionar políticas de segurança de Monitoramento de evento ou aplicar o mascaramento de dados de sandbox.

O **Scale Center** fornece visibilidade em nível de transação de operações de execução longa, padrões de rendimento, hotspots de exceção e consumo de limite do regulador. O Centro de escala revela quais operações consomem mais recursos, quais transações se aproximam dos limites de tempo limite e onde o investimento em otimização geraria o maior impacto operacional.

Estabeleça as linhas de base do Centro de escala durante a estabilização da solução e revise as linhas de base após cada versão principal. Desempenho sem contexto é difícil de interpretar. A comparação da linha de base revela se as alterações melhoraram ou reduziram o desempenho, guiando decisões de otimização adicionais.

- **Configurar trilha de auditoria:** rastreia alterações de configuração, incluindo modificações de permissão, implantações de metadados, ações administrativas e atualizações de configuração de segurança com retenção de até 180 dias nativamente. A Trilha de auditoria de configuração dá suporte a investigações de segurança, validação de conformidade e postmortems de incidentes revelando quem alterou qual configuração e quando. Exporte as entradas da Trilha de auditoria de configuração para retenção além de 180 dias quando requisitos de conformidade ou contratuais exigirem janelas históricas mais longas.
- **Trilha de auditoria em campo:** (requer Salesforce Shield) rastreia alterações de valor de campo históricas. Habilite a Trilha de auditoria de campo de modo seletivo para campos que contêm dados confidenciais, dados regulamentados que exigem histórico de alterações ou dados críticos de negócios em que a compreensão de valores históricos ajuda a operações e relatórios de conformidade.
- **Verificação de saúde:** fornece avaliação de configuração de segurança automatizada comparando as configurações atuais com as recomendações de linha de base de segurança do Salesforce. Agende análises trimestrais da Verificação de integridade e remedia as descobertas com base na priorização de risco para seu ambiente. Nem todas as descobertas exigem remediação se você tiver controles compensatórios ou tolerâncias de risco diferentes das recomendações padrão, mas cada descoberta merece uma revisão deliberada.

#### Monitoramento de aplicativo e integração

O monitoramento de plataforma revela a integridade no nível da organização, mas omite problemas específicos do aplicativo. Monitore a integridade do aplicativo da perspectiva do usuário instrumentando jornadas de negócios essenciais:

Defina processos críticos do usuário com base no impacto dos negócios e monitore taxas de sucesso de ponta a ponta, tempo de conclusão, pontos de abandono e taxas de erro. Os fluxos críticos geralmente incluem atividades geradoras de receita (envio de pedido, execução de contrato, fechamento de oportunidade), atividades de alto volume (login do usuário, operações de pesquisa, criação de registro) e atividades obrigatórias de conformidade (captura de consentimento, cumprimento de direitos de sujeito de dados, fluxos de trabalho sensíveis à auditoria).

Processos de instrumento com marcadores de marco indicando início, conclusão, abandono e falha em cada etapa significativa. Alerte quando as taxas de sucesso do fluxo ficam abaixo dos limites aceitáveis ou a duração excede as metas de latência. O monitoramento em nível de processo revela problemas invisíveis no monitoramento em nível de componente porque uma jornada do usuário que afeta várias classes do Apex, vários fluxos, três eventos de plataforma e duas integrações externas pode falhar em qualquer ponto de transição.

Monitore a integridade da integração bidirecionalmente. Acompanhe chamadas de saída para sistemas externos para taxas de sucesso, latência, padrões de nova tentativa e tipos de erro. Acompanhe chamadas de entrada de sistemas externos para padrões de volume, falhas de autenticação, erros de validação de dados e duração do processamento. O monitoramento de integração costuma revelar problemas do sistema externo antes que os operadores os detectem, habilitando a escalação proativa.

Estabeleça SLAs de integração com parceiros externos e monitore o desempenho real em relação às metas confirmadas. Quando ocorrem violações do acordo de nível de serviço (SLA), a telemetria distingue se os problemas se originam no Salesforce, na camada de integração, no caminho de rede ou no sistema externo. Essa distinção é importante durante a escalação de incidentes e negociações de contrato.

#### Indicadores e objetivos de nível de serviço

Indicadores de nível de serviço (SLIs) são métricas cuidadosamente selecionadas que representam a qualidade percebida pelo usuário. Objetivos de nível de serviço (SLOs) são valores de destino para SLIs que balanceiam as expectativas do usuário com o investimento operacional. Para soluções do Salesforce, os SLIs eficazes incluem:

- **Disponibilidade:** Percentual de tempo pelo qual a solução responde com sucesso às solicitações do usuário. Meça a disponibilidade da perspectiva do usuário, não da perspectiva da infraestrutura. Uma solução em que a plataforma está disponível, mas os usuários não podem fazer login devido a uma configuração incorreta de Single Sign On (SSO) não está disponível independentemente do tempo de atividade da plataforma.
- **Latency:** Tempo do início da ação do usuário até a resposta visível. Defina metas de latência em percentis específicos (p50, p90, p99) em vez de médias, pois as médias obscurecem as experiências terríveis sofridas pelas solicitações mais lentas. Uma latência p99 de 8 segundos significa que 1 em cada 100 solicitações leva mais de 8 segundos, o que pode representar milhares de experiências ruins diariamente em soluções de alto tráfego.
- **Taxa de sucesso:** Percentual de operações concluídas sem erros visíveis ao usuário. Diferencie entre erros causados pelo usuário (entrada inválida, permissões insuficientes) e erros causados pelo sistema (falhas de limite do regulador, tempos limite de integração, exceções não tratadas). Somente erros causados pelo sistema são considerados nos SLOs de taxa de sucesso.
- **Transferência:** Volume de operações concluídas por unidade de tempo. A taxa de transferência é importante para processamento em lote, importações de dados, trabalhos agendados e operações em massa em que cumprir prazos de negócios depende da capacidade de processamento.

Defina SLOs com base nos requisitos do usuário, não nos recursos técnicos. A pergunta não é "quão rápido podemos fazer isso?" mas, em vez disso, "quão rápido isso deve ser para os usuários atingirem suas metas?" Um destino de carregamento de página de 200ms será sem significado se os usuários puderem tolerar dois segundos. Por outro lado, uma meta de dois segundos será sem significado se os usuários abandonarem após 500ms. Pesquisa do usuário, análise da sessão e requisitos de negócios informam metas de SLO realistas.

Monitore a taxa de queima de SLI para detectar quando as violações de SLO acumuladas esgotam os orçamentos de erro. Orçamentos de erro representam taxas de falha aceitáveis que balanceiam a experiência do usuário com o investimento operacional. Quando a taxa de queima exceder os níveis sustentáveis, pare o trabalho do recurso e concentre-se em melhorias de confiabilidade até que os SLOs sejam recuperados. Essa disciplina impede o padrão comum em que as equipes ignoram a confiabilidade degradante enquanto perseguem prazos de recurso até que falhas catastróficas obrigem a resposta de emergência.

#### Arquitetura de alerta

Os alertas notificam os humanos quando sistemas automatizados detectam problemas que exigem julgamento ou ação humana. O alerta eficaz equilibra a cobertura (detectando problemas reais) com a precisão (evitando falsos alertas). O aviso ruim perde incidentes (faixa de alertas, limites muito altos) ou cria fadiga de alerta (muitos alertas, limites muito baixos), em que os operadores aprendem a ignorar notificações.

Elabore alertas sobre a capacidade de ação. Cada alerta deve responder a três perguntas:

1. Qual é o problema?
2. Por que isso importa?
3. O que devo fazer?

Alertas sem respostas claras treinam os operadores a ignorá-los. Por exemplo, um alerta informando que "chamadas à API excederam 80% do limite" sem contexto sobre qual API, qual integração ou qual ação realizar fornece informações insuficientes para resposta.

Implemente os níveis de gravidade do alerta que correspondam aos procedimentos de escalação operacionais:

- **Alertas críticos:** indicar a degradação do serviço voltado para o usuário que requer resposta imediata independentemente da hora do dia. Engenheiros na chamada da página de alertas críticos. Exemplos incluem falhas de login que excedem o limite definido, fluxos geradores de receita abaixo do SLO de disponibilidade ou detecção de perda de dados.
- **Alerta de alerta:** indicar problemas que se tornarão críticos sem intervenção, mas que ainda não afetam os usuários. Os avisos geram pedidos para investigação no horário comercial. Exemplos incluem tendência de consumo de API em relação aos limites diários, trabalhos em lote concluídos, mas sem metas de SLA, ou erros de integração aumentando, mas ainda abaixo do limite de falha.
- **Alertas de informação:** fornecer conhecimento sobre alterações operacionais sem exigir ação. Os alertas de informações aparecem nos painéis de monitoramento, mas não geram notificações. Exemplos incluem implantações bem-sucedidas, conclusão de manutenção agendada ou alterações de configuração.

Estabeleça o ritmo de revisão de alerta para avaliar a qualidade do alerta e ajustar limites com base nos padrões reais de incidentes. Acompanhe as métricas de alerta, incluindo taxa de positivos verdadeiros (alertas indicando problemas reais), taxa de positivos falsos (alertas em que não havia problema) e tempo para resolução (quão rápido os alertas levaram à resolução do incidente). As altas taxas falsas positivas indicam limiares excessivamente sensíveis que precisam ser ajustados para restaurar a Trust do operador.

### Práticas de DevOps

A cultura DevOps combina responsabilidades de desenvolvimento e operações em equipes unificadas que são proprietárias dos resultados da solução da confirmação inicial de código até a operação de produção. O DevOps permite uma entrega mais rápida, maior qualidade e melhores resultados operacionais em comparação a organizações isoladas tradicionais em que os desenvolvedores entregam trabalho a equipes de operações que não têm o contexto para executá-lo de modo eficaz.

| Fase | Aspecto | Compromissos |
| :---- | :---- | :---- |
| **Lean Otimizado** — Envie rápido com sobrecarga mínima do pipeline | Metadados controlados por origem implementados manualmente por meio da interface de linha de comando (CLI) ou de um ambiente de desenvolvimento integrado gerenciado (IDE)/ferramenta. Validação e reversão são manuais, reversão sendo desfazer as alterações manualmente e reimplantar a versão anterior. | Sobrecarga do pipeline mais baixa e caminho mais rápido para produção para uma pequena área. Conforme a contagem de equipe e componente aumenta, a implantação manual se torna o gargalos e a qualidade depende inteiramente da disciplina individual, em vez de de um gate imposto. |
| **Otimizada em escala** — Mudança repetível com chave no ritmo seguro | Integração/implementação contínua automatizada. Cada compromisso é criado e testado em um ambiente novo, uma ramificação principal protegida bloqueia mesclagens até as verificações serem aprovadas e as alterações são promovidas por meio de níveis de sandbox com validação antes da produção. | Alteração repetível e encaixada em um ritmo seguro mais rápido, com regressões capturadas antes da mesclagem. Exige que a engenharia crie e opere o pipeline, mantenha os pacotes de teste dos quais depende e mantenha os níveis de sandbox atualizados. |
| **Governação Otimizada** – versão provável e controlada em toda a empresa | Liberação controlada. Portões de aprovação e exposição progressiva no pipeline, alteração regulada de maneira consistente em várias organizações e sistemas, com cada implantação auditável e reversível em relação a um padrão definido. | Alteração provável, responsável e reversível em escala corporativa. Contra a aprovação e o peso de auditoria que desacelera cada alteração e a orquestração para manter a governança de versão consistente entre organizações. |

#### Desenvolvimento conduzido por origem

O desenvolvimento conduzido por origem trata todos os artefatos de solução (metadados, configuração, código, documentação) como arquivos de origem controlados por versão, em vez de uma configuração de apontar e clicar que reside apenas em organizações. O controle de origem habilita compilações reproduíveis, desenvolvimento colaborativo, rastreamento de alteração e pipelines de implementação automatizados.

O Salesforce DX fornece a cadeia de ferramentas para desenvolvimento orientado por origem. A API de metadados expõe a configuração da organização como arquivos XML. Organizações teste fornecem ambientes de desenvolvimento descartáveis criados com base no controle de origem. As ferramentas da CLI habilitam a implantação com script e a manipulação da organização. Os sistemas de controle de versão, incluindo o Git, rastreiam alterações e habilitam fluxos de trabalho colaborativos.

Estruture metadados deliberadamente para habilitar a colaboração da equipe. As estruturas de pacote modulares permitem que as equipes trabalhem de modo independente sem conflitos de mesclagem. Separe componentes compartilhados (layouts de página, conjuntos de permissões e campos personalizados) de componentes específicos do recurso (classes do Apex, fluxos e componentes do Lightning). Limites de propriedade claros impedem o caos de todos mudando tudo.

#### Revisão de código

A revisão de código fornece controle de qualidade, compartilhamento de Knowledge e oportunidades de aprendizagem antes que as alterações cheguem à produção. As análises de código efetivas equilibram a rigor com a velocidade, fornecendo feedback relevante sem se tornarem gargalos de implantação.

Estabeleça critérios de análise claros. Os revisores verificam:

- Correcção – o código faz o que afirma?
- Capacidade de manutenção – os desenvolvedores futuros podem entender e modificar isso?
- Desempenho – essa abordagem escala adequadamente?
- Segurança – Há riscos de injeção ou desvios de permissão?
- Consistência – Isso corresponde aos padrões e padrões do projeto?

Sem critérios explícitos, as análises se tornam subjetivas ou superficiais.

Exigir duas aprovações para alterações vinculadas à produção. A aprovação de um único revisor cria silos do Knowledge e elimina questões que perspectivas alternativas capturariam. O requisito de dois revisores distribui o Knowledge, mantém o fator de barramento acima de um e captura mais defeitos. Equilibrar os requisitos de aprovação com o tamanho da equipe: exigir três aprovações em uma equipe de cinco pessoas cria gargalos.

Mantenha solicitações de pull (PRs) pequenas. Os PRs com centenas de linhas alteradas recebem revisão cursória porque os revisores enfrentam uma sobrecarga cognitiva. Os PRs que alteram um recurso em 200-400 linhas recebem uma revisão aprofundada que captura problemas sutis. Divida recursos grandes em partes revisáveis que são entregues incrementalmente.

Automatize verificações mecânicas. Formatação de código, conformidade da convenção de nomenclatura, requisitos de cobertura de teste e verificações de análise estáticas devem ser executadas automaticamente em vez de consumir a atenção do revisor. Os revisores devem se concentrar em questões de lógica, design e capacidade de manutenção que exigem estimativa humana.

#### Estratégia de teste

Os testes dão confiança de que as soluções funcionam corretamente e continuam funcionando conforme as alterações se acumulam. O teste efetivo equilibra a cobertura (quanto teste de código e funcionalidade é realizado) com a velocidade de execução (quão rápido os pacotes de teste são concluídos) e a carga de manutenção (quanto esforço é necessário para manter os testes).

- **Testes de unidade:** validar componentes individuais em isolamento. Os testes de unidade do Apex validam métodos e classes isoladamente dos dados da organização existentes e dependências externas. Os testes do Componente da Web Lightning validam a lógica do componente e a renderização sem APIs de back-end. Testes de unidade bem projetados são executados em segundos, fornecendo feedback instantâneo durante o desenvolvimento. Foque uma cobertura de código de requisito mínima acima de 75% apenas de testes de unidade, tratando a cobertura como piso, não teto.
- **Testes de integração:** validar interações entre componentes. Os testes de integração realizam operações reais de banco de dados, chamadas reais para sistemas externos simulados e comportamento de limite de controlador autêntico. Os testes de integração capturam pressuposições que os testes de unidade ignoram: estados de dados inesperados, problemas de permissão, limites de operação em massa e dependências de pedido acionador. Os testes de integração são executados em segundos a minutos por teste.
- **Testes completos (E2E):** validar jornadas do usuário concluídas do login até a conclusão da tarefa. Os testes E2E são executados em ambientes de Sandbox completo, exercendo interações da IU, processos de back-end, operações assíncronas e pontos de contato de integração. O E2E testa problemas que só aparecem quando o sistema completo é executado: condições de corrida, fluxos de trabalho do usuário inesperados, problemas de configuração do ambiente. Os testes E2E são executados em minutos a horas para pacotes abrangentes.
- **Testes de desempenho:** validar o comportamento da solução sob carregamento. Os testes de desempenho medem tempos de resposta, taxa de transferência, consumo de recurso e proximidade do limite do controlador sob padrões de tráfego realistas. Os testes de desempenho impedem a liberação de alterações que prejudicam o desempenho, capturam padrões de consulta N+1 antes da produção e validam o tempo limite de capacidade antes das estações de pico. Os testes de desempenho exigem volumes de dados semelhantes a produção e são executados em ambientes de teste dedicados.

Implementar estratégia de pirâmide de teste: muitos testes de unidade rápidos, menos testes de integração, testes seletivos E2E junto com testes de desempenho validados separadamente sob carga. Esse saldo permite uma iteração rápida (testes de unidade rápidos fornecem feedback imediato) ao mesmo tempo que garante que os pontos de integração funcionem corretamente (testes de integração capturam problemas entre componentes) e a experiência do usuário permaneça aceitável (testes E2E validam jornadas completas).

Automatize a execução de testes em pipelines de CI. Não execute manualmente pacotes de teste antes de confirmações, em vez disso, deixe o CI executar pacotes de teste automaticamente antes de cada confirmação. O teste automatizado captura regressões imediatamente, impõe padrões de qualidade de maneira consistente e impede a degradação gradual da qualidade que ocorre quando o teste manual se torna opcional durante a pressão do prazo.

#### Pipelines CI/CD

Os pipelines de integração contínua (CI) e implantação contínua (CD) automatizam o caminho da confirmação de código à implantação de produção. O CI/CD reduz erros humanos, acelera o feedback, oferece verificações de qualidade consistentes e habilita o ritmo de liberação rápido.

- A **integração contínua** cria, testa e valida automaticamente cada compromisso de código. Quando os desenvolvedores enviam confirmações por push para o controle de versão, os sistemas CI ativam novas organizações, implementam as alterações, executam pacotes de teste automatizados, realizam análise de código estático, verificam os requisitos de cobertura de teste e relatam resultados em minutos. O feedback rápido permite que os desenvolvedores corrijam problemas enquanto o contexto está atualizado, em vez de descobrir problemas dias depois durante os testes manuais de integração.

Exigir o sucesso do CI antes de permitir mesclagens para a ramificação principal. Essa disciplina (geralmente chamada de "proteger principal") impede que código corrompido se acumule em ramificações compartilhadas em que bloqueie outros desenvolvedores. As ramificações protegidas com portões de CI mantêm a ramificação principal implementável a qualquer momento, habilitando a liberação sob demanda em vez de liberação quando principal acontece para o trabalho.

- A **implementação contínua** implanta automaticamente alterações validadas por meio de ambientes para a produção. Depois que o CI valida alterações em ambientes isolados, os pipelines de CD são implementados em sandboxes de integração, executam testes adicionais, implantam no preparo, executam a validação final e, opcionalmente, implantam na produção automaticamente ou após os portões de aprovação manual.

Implemente estratégias de implantação progressiva que limitam o raio de explosão durante implantações de produção:

- **Implantação azul-verde:** mantém dois ambientes de produção idênticos. O tráfego é roteado para o ambiente azul enquanto o ambiente verde recebe uma nova implantação. Após a validação, o tráfego alterna para o ambiente verde. O ambiente azul permanece em execução como um destino de reversão instantânea.
- **Implantação do Canary:** libera alterações a pequenos subconjuntos de usuários antes da implantação completa. A canária inicial recebe um pequeno percentual do tráfego enquanto monitora as taxas de erro, a latência e o comportamento do usuário. Canários bem-sucedidos se expandem progressivamente (por exemplo, de 5% a 25%, depois de 50% e depois de 100%). Problemas detectados durante a implementação do Canary cancelam a liberação antes de afetarem todos os usuários. A implantação Canary funciona bem para soluções do Salesforce com camadas de roteamento externas ou sinalizadores de recurso que permitem a exposição seletiva de recursos.
- **Bandeiras de recurso:** habilite o controle de tempo de execução da visibilidade de recursos independentemente do momento da implementação. Novos recursos são implementados em produção, mas permanecem ocultos atrás de sinalizadores até serem explicitamente habilitados. Os sinalizadores de recurso oferecem suporte à implantação canária, testes A/B, distribuição gradual e reversão instantânea alternando sinalizadores em vez de implantar código.

*Nota*: Os padrões de implementação canário e azul-verde se aplicam a aplicativos personalizados hospedados no Heroku ou aplicativos MuleSoft implantados no CloudHub 2.0 por meio de controles de alocação de recursos e distribuição de tráfego. As principais implantações de metadados da Salesforce Platform são transações de tudo ou nada.

#### Infraestrutura como código

A infraestrutura como código (IaC) trata a definição de um ambiente – forma da organização, metadados, dependências e os dados de configuração e seed que a tornam funcional – como uma origem controlada por versão, em vez de uma configuração feita manualmente em cada organização. No Salesforce, não há servidores para provisionar, assim, o IaC controla como um ambiente é montado, não o hardware sob ele. Ambientes codificados são reproduíveis, comparáveis e descartáveis, e é exatamente isso que os impede de se desviar.

Os ambientes são definidos a partir da origem, em vez de ajustes manuais. Um arquivo de definição de organização teste especifica edição, recursos habilitados e configurações para que qualquer pessoa, ou um pipeline, possa ativar uma organização idêntica descartável sob demanda. Os sandboxes seguem um caminho diferente: eles são provisionados de uma definição que dá um nome ao tipo de cópia e ao modelo, depois herdam a configuração da organização de produção que clonam, proporcionando ambientes de maior fidelidade para integração e preparação. As definições de pacote declaram os componentes e as dependências de uma solução, tornando as compilações reproduíveis da origem em vez de dependentes do estado acumulado de uma organização de longa vida.

A linha de base que todos os ambientes presumem também tem controle de versão. Metadados personalizados, configuração da credencial nomeada e definições de configuração personalizadas são implementados como metadados, enquanto valores de configuração e registros de referência são carregados de dados de seed com controle de versão. Manter ambos no controle de origem junto com o código significa que cada ambiente começa com uma linha de base conhecida e consistente, em vez de uma configurada manualmente.

Codificar ambientes dessa maneira ataca o desvio de configuração em sua origem. Quando a definição de um ambiente fica no controle de versão, as diferenças entre os ambientes aparecem como discrepâncias visíveis em vez de discrepâncias silenciosas, e a recriação de um ambiente limpo é mais rápida do que depurar um que foi desviado. O reprovisionamento da origem reduz a recuperação quando um ambiente se torna corrompido e permite que os pipelines apresentem ambientes descartáveis para cada alteração sem configuração manual.

#### Estratégia de sandbox

Os sandboxes fornecem ambientes isolados para desenvolvimento, teste e treinamento sem arriscar dados ou configuração de produção. Uma estratégia de sandbox eficaz equilibra a fidelidade do ambiente (quão perto os sandboxes correspondem à produção) com o custo e a frequência de atualização.

- Os **developer sandboxes** fornecem ambientes isolados leves para desenvolvimento de recursos individuais. Os desenvolvedores criam organizações teste usando o controle de origem para trabalho diário, usando sandboxes do desenvolvedor para testes de integração com dependências compartilhadas. Os Developer Sandboxes e as organizações teste são atualizados com frequência mantendo a configuração sincronizada com a produção.
- Os **sandboxes de integração** (developer pro ou copy parcial) fornecem ambientes compartilhados em que vários recursos se integram e interagem. Os sandboxes de integração incluem dados de produção suficientes para testar fluxos de trabalho realistas sem o custo e a complexidade de cópias de dados completas. Os testes de integração são executados em sandboxes de integração antes da promoção para preparação.
- Os **sandboxes de preparação** (cópia completa) refletem a configuração e os dados de produção, fornecendo validação final antes da implantação da produção. Os sandboxes de preparação recebem versões antes da produção, habilitando testes semelhantes a produção de procedimentos de implementação, características de desempenho e scripts de migração de dados. Os sandboxes de preparação são atualizados trimestralmente ou antes das versões principais.
- Os **sandboxes de treinamento** oferecem ambientes realistas para treinamento e demonstração do usuário sem expor dados reais do cliente. Os sandboxes de treinamento podem conter dados sintetizados ou dados de produção anônimos. Os ambientes de treinamento permanecem estáveis por períodos estendidos para dar suporte a materiais de treinamento e processos de certificação consistentes.

Automatize a atualização de sandbox e o carregamento de dados. A atualização manual do sandbox se torna um gargalo que evita testes frequentes com dados semelhantes a produção. Os procedimentos de atualização automatizados combinados com scripts de carregamento de dados habilitam a redefinição de ambiente sob demanda, oferecendo suporte a pipelines de integração contínuos e necessidades de teste manual.

Nota: "Sandbox" tem dois significados distintos em uma empresa agente. Os sandboxes acima são ambientes: cópias isoladas de uma organização em que as equipes criam e testam antes que as alterações cheguem à produção. Sandboxar as ações de um agente é diferente. É o limite de tempo de execução que restringe onde e como uma ação autônoma é executada, por meio de permissões com escopo, acesso limitado a objetos e integração e execução controlada, para que o agente não possa ir além do escopo desejado. As duas são complementares: um Developer Sandbox é onde você valida as ações de um agente em relação a dados não de produção, e o sandbox de ação é o que contém essas ações na produção.

#### Práticas de implantação segura

Mesmo com pipelines automatizados, as implantações têm risco. Práticas de implantação seguras mitigam o risco por meio de validação, monitoramento e execução controlada:

- **Validação de implantação:** executa a implementação como execução a seco sem confirmar alterações. A validação captura erros de implementação (dependências ausentes, conflitos de componente, referências inválidas) antes da implementação real. O Salesforce oferece suporte a implantações de validação por meio da IU e da CLI, habilitando a validação em produção durante o horário comercial, mesmo quando a implantação real espera por janelas de manutenção.
- **Monitoramento de implantação:** monitora as principais métricas durante e após a implantação. Monitore taxas de erro, métricas de desempenho, taxas de sucesso de fluxo de usuário e consumo de API. Alterações súbitas após a implantação indicam regressão que requer investigação e possível reversão. O monitoramento automatizado compara métricas pré-implementação e pós-implementação, alertando quando o desvio estatístico excede os limites.
- **Manuscritos de implementação:** procedimentos de implementação de documentos, incluindo pré-requisitos, etapas de execução, verificações de validação, procedimentos de reversão e plano de comunicação. Os manuais transformam implantações de cerimônias de Knowledge tribais estressantes em procedimentos de rotina que qualquer um pode executar. Os manuais evoluem por meio de retrospectivas de implementação que capturam as lições aprendidas e impedem problemas recorrentes.
- **Capacidade de reversão:** fornece um caminho de escape quando as implantações falham. O reversão de metadados do Salesforce exige a reimplantação da versão anterior em vez de comandos de reversão nativos, tornando o controle de versão crítico. Mantenha os pacotes de implementação para cada versão de produção habilitando a reimplantação rápida. Para alterações de dados, mantenha backups pré-implementação que habilitem a restauração. Para alterações de configuração, rastreie valores anteriores na Trilha de auditoria de configuração.

Agende implantações durante períodos de baixo tráfego quando o impacto da implantação afetar menos usuários. Implantações de fim de semana e noite minimizam o risco de negócios, mas aumentam a carga operacional. Balance o impacto do usuário em relação à sustentabilidade da equipe. Soluções com práticas de implantação robustas e monitoramento abrangente podem ser implementadas com segurança durante o horário comercial, mas soluções não comprovadas se beneficiam da implantação fora do horário comercial até que a confiança seja criada.

#### Gerenciamento de configuração

A configuração é metadados que regem o comportamento da solução: configurações da organização, recursos, permissões, integrações e personalização. As alterações de configuração afetam a execução de soluções imediatamente sem implantação de código, tornando o gerenciamento de configuração crucial para a estabilidade operacional.

Configuração de versão no controle de código-fonte junto com código. Definições de perfil, atribuições de conjunto de permissões, configurações personalizadas, definições de evento de plataforma, credenciais nomeadas e configurações de site remoto pertencem ao controle de versão. A configuração com controle de versão habilita a automação de implementação, o rastreamento de alteração, a consistência do ambiente e o recurso de reversão.

Detectar e remediar o desvio de configuração. Ao longo do tempo, as organizações de produção se desviam da configuração documentada à medida que os administradores fazem alterações diretas, correções rápidas ignoram processos de implementação normais e soluções alternativas não documentadas se acumulam. A comparação automatizada entre a configuração de produção e o controle de versão revela um desvio. Agende a detecção e a remediação de desvio trimestrais para evitar que o débito da configuração se acumule até o ponto em que as implantações se tornam imprevisíveis.

Decisões de configuração do documento e sua fundamentação. Os futuros managers precisam entender não apenas o que está configurado, mas também o porquê. Definir padrões organizacionais como Privado para conta, mas Público para contato requer documentação explicando o requisito de negócios que levou a essa decisão. Sem uma fundamentação documentada, alterações futuras correm o risco de violar pressuposições escondidas em processos de negócios.

### Automação e eficiência

A automação elimina o trabalho manual repetitivo, reduz o erro humano e permite que as operações sejam dimensionadas sem um crescimento proporcional da população. Para soluções do Salesforce, as oportunidades de automação abrangem recursos de plataforma declarativa, automação programática e procedimentos operacionais.

#### Automação de primeira declaração

As ferramentas de automação declarativa do Salesforce Flow Builder, Campos de fórmula, Regras de validação, Processos de aprovação permitem que não desenvolvedores implementem lógica de negócios complexa sem código. A automação declarativa oferece vantagens de governança (os administradores podem modificar sem implantações), transparência (dos documentos de design visual em si) e otimização de plataforma (operações declarativas geralmente são executadas com mais eficiência do que código equivalente).

- **Flow Builder:** automatiza processos complexos combinando interação do usuário, manipulação de dados, lógica de negócios e integração. Os fluxos tratam de padrões comuns, incluindo criação de registro com pesquisas dependentes, roteamento de aprovação condicional, importações de dados de várias etapas, trabalhos de limpeza agendados e fluxos de trabalho de notificação de erro. Fluxos iniciados automaticamente são executados em alterações de registro, intervalos agendados ou invocação explícita do código. Os fluxos de tela conduzem os usuários por processos de várias etapas com a lógica de ramificação com base na entrada do usuário.

Projete fluxos para reutilizabilidade e capacidade de manutenção. Os subfluxos encapsulam padrões comuns (como manipulação de erros ou lógica de bloqueio de registro) que vários fluxos pai reutilizam. Variáveis de fluxo bem nomeadas e descrições explícitas criam lógica de autordocumentação que os futuros manuais entendem. O design de fluxo modular permite testar componentes individuais antes da integração.

- **Campos de fórmula:** calcular valores dinamicamente de outros campos sem atualizações de código ou banco de dados. As fórmulas oferecem suporte a cálculos complexos, lógica condicional, aritmética de data e manipulação de texto. Os campos de fórmula funcionam em relatórios, modos de exibição de lista, regras de validação e fluxos, fornecendo cálculos consistentes em diferentes contextos. As fórmulas são executadas de modo eficiente porque não consomem armazenamento de banco de dados e calculam rapidamente durante o acesso ao registro.
- **Regras de validação:** impor a qualidade dos dados no momento de salvar. As regras de validação capturam erros de entrada de dados, impõem regras de negócios e impedem transições de estado inválidas. Coloque regras de validação em objetos padrão e personalizados para capturar erros independentemente da fonte de dados: UI, API, Data Loader, integração. Mensagens de erro de regra de validação bem elaboradas orientam os usuários a corrigir problemas, em vez de frustrá-los com mensagens técnicas enigmáticas.
- **Processos de aprovação:** encaminhe registros pelas aprovações necessárias antes do avanço do status. Os processos de aprovação implementam hierarquias de autoridade de assinatura, revisões de conformidade, aprovações legais e fluxos de trabalho de consentimento de várias partes. Os processos de aprovação fornecem trilhas de auditoria automaticamente, registrando quem aprovou o que e quando sem desenvolvimento personalizado.

#### Padrões de automação programática

Embora a automação declarativa trate muitos cenários, requisitos complexos ou restrições de desempenho às vezes exigem automação programática no Apex. Automação eficiente do Apex equilibra poder e flexibilidade com desafios de manutenção e governança.

- As **estruturas de acionador** fornecem uma estrutura consistente para lógica de acionador de banco de dados. Estruturas de acionador bem projetadas separam preocupações (quando a lógica é executada, que lógica é executada, como as dependências são ordenadas), habilitam/desabilitam manipuladores individuais sem alterações de código e evitam problemas de recursão por meio do rastreamento de contexto. Estruturas de acionador tornam a automação do Apex mais manejável, impedindo o antipadrão "um grande acionador", em que lógica não relacionada se acumula em monólitos não mantidos.
- O **Lotex Apex** processa grandes volumes de dados de forma assíncrona em blocos, respeitando os limites do regulador enquanto executa operações que atingiriam o tempo limite na execução síncrona. Os trabalhos em lote tratam de limpeza de dados, atualizações em massa que ultrapassam limites de objeto, cálculos complexos que exigem várias consultas por registro e operações de migração de dados. Projetar trabalhos em lote para idempotência: executar o mesmo trabalho duas vezes deve produzir o mesmo resultado sem trabalho duplicado ou corrupção.
- O **Apex** enfileirável encadeia trabalhos assíncronos por meio de sequências de trabalhos explícitas. Onde os métodos futuros não funcionam, o Apex enfileirável habilita sequências estruturadas em que a conclusão de um trabalho aciona o próximo. Os trabalhos enfileiráveis oferecem suporte à orquestração complexa, incluindo chamadas à API seguidas por processamento de dados, transformações de dados de vários estágios e lógica de repetição de tentativas com fallos exponenciais.
- O **Apex agendado** executa trabalhos em intervalos fixos. Os trabalhos agendados lidam com limpeza periódica, sincronização de dados noturna, pesquisas de integração por hora e processamento de fim do dia. Agende trabalhos durante períodos de baixo tráfego e implemente monitoramento para detectar execuções perdidas. Considere se os intervalos agendados realmente atendem às necessidades de negócios ou se o acionamento conduzido por evento responderia mais rapidamente.

Projete automação programática para visibilidade operacional. Horas de início/término do registro, contagens de registros processadas, erros encontrados e métricas de desempenho. Quando os trabalhos em lote falham silenciosamente, eles costumam passar despercebidos até que os usuários percebam problemas de dados dias depois. O registro proativo e o alerta transformam falhas silenciosas em incidentes diagnosticáveis.

#### Eventos de plataforma para arquitetura conduzida por evento

Os Eventos de plataforma habilitam a arquitetura acionada por evento em que os produtores publicam eventos sem conhecer os consumidores e os consumidores assinam eventos sem depender de produtores. A arquitetura acionada por evento desconecta componentes, habilita o processamento assíncrono e dá suporte a padrões de integração em vários idiomas.

- **Publicação de evento de plataforma:** notifica os assinantes interessados sobre ocorrências comerciais significativas. O posicionamento do pedido, o processamento do pagamento, a conclusão do cumprimento, a violação do SLA e as condições de erro representam todos os eventos que valem a pena publicar. As cargas úteis de evento incluem contexto suficiente para os assinantes reagirem adequadamente sem consultas adicionais. Publique eventos de acionadores, fluxos, chamadas do Apex ou da API, proporcionando flexibilidade na origem de eventos.
- **Assinaturas de evento de plataforma:** reagir a eventos publicados por meio de acionadores, fluxos ou plataformas de integração externas do Apex. Os assinantes processam eventos de maneira assíncrona, o que significa que os editores não aguardam a conclusão do assinante. O processamento conduzido por evento respeita os limites do controlador distribuindo trabalho entre contextos de execução separados em vez de consumir limites em transações síncronas em massa.
- **Repetição de evento:** permite que os assinantes processem eventos históricos. Use o ID de reprodução de evento de plataforma para reproduzir eventos de um ponto específico. Os assinantes externos devem gerenciar seu próprio estado de ID de reprodução. Como a entrega é pelo menos uma vez, o processamento de duplicados é possível, lidando com isso na lógica do assinante. Configure a retenção de eventos com base nos requisitos de recuperação do assinante: 72 horas para eventos de plataforma de alto volume e 24 horas para eventos padrão legados são suficientes para recuperação rápida, a retenção mais longa oferece suporte a cenários de recuperação de desastres.

Projete eventos para estabilidade. Os esquemas de evento se tornam contratos entre produtores e consumidores. Alterações de esquema exigem coordenação entre várias equipes e sistemas. Adicione novos campos em vez de modificar os campos existentes ao estender eventos. Eventos de versão explicitamente quando alterações de falha se tornam inevitáveis.

| Fase | Aspecto | Compromissos |
| :---- | :---- | :---- |
| **Lean Otimizado** — lógica padrão com automação sem código | Automação declarativa para lógica de negócios. Fluxos, campos de fórmula, regras de validação e processos de aprovação tratam de padrões padrão. Os humanos lidam manualmente com as exceções em execuções. | Mais rápido de criar e alterável sem implantação. Conforme o volume e a complexidade aumentam, a automação apenas declarativa atinge os limites de desempenho e capacidade de manutenção, e a lógica não documentada se acumula mais rapidamente do que pode ser controlada. |
| **Otimizada em escala** — Execute trabalhos complexos e de alto volume sem esforço manual | Automação programática e conduzida por evento para o que a declaração não pode suportar. Estruturas de acionador, trabalhos em lote e enfileiráveis seguros em massa e eventos de plataforma desconectam os produtores dos consumidores, cada um criado idempotente e instrumentado. | Lida com trabalho assíncrono de alto volume e de várias etapas que de outra forma consumiria limites ou falha em escala. Exige a engenharia para criá-lo em massa e idempotente e a instrumentação para evitar que falhas silenciosas se ocultem na execução assíncrona. |
| **Governação Otimizada** – Controle a automação com confiança em toda a empresa | Automação orquestrada e governada. Contratos de evento estáveis com controle de versão, habilitação controlada do que é executado e padrões de automação consistentes aplicados a uma empresa, todos auditáveis. | Autonomia confiável em escala corporativa com controle provável sobre o que é executado. Contra a coordenação para manter contratos de evento entre equipes e o peso da governança que torna lenta a alteração de qualquer automação compartilhada. |

### Gerenciamento de incidente

Incidentes são interrupções ou degradações não planejadas no serviço que exigem resposta para restaurar operações normais. O gerenciamento de incidentes eficaz detecta problemas rapidamente, os encaminha para respondentes qualificados, os resolve de modo eficiente e extrai o aprendizado para evitar recorrência.

#### Detecção e resposta de incidentes

- **Velocidade de detecção:** determina a duração do impacto do incidente. Quanto mais rápido você detectar problemas, menos danos serão acumulados antes do início da resposta. Os mecanismos de detecção incluem alertas de monitoramento automatizado (de sistemas de observabilidade), relatórios do usuário (pedidos de suporte e escalonamento direto) e monitoramento externo (transações sintéticas e serviços de verificação de tempo de atividade de fora da sua rede).

Priorize incidentes por impacto do usuário, em vez de gravidade técnica. Por exemplo, um erro de API que afeta trabalhos em lote interno tem uma urgência diferente de falhas de login que impedem todo o acesso do usuário.

A gravidade do incidente orienta o tempo da resposta e os caminhos de escalação:

| Nível de gravidade | Descrição | Exemplo |
| :---- | :---- | :---- |
| Gravidade 1 | Incidentes que impedem funções de negócios críticas, afetam todos ou a maioria dos usuários, causam perda de dados ou apresentam emergências de segurança. Os incidentes de gravidade 1 acionam uma resposta imediata, incluindo notificação executiva, coordenação da sala de guerra e resposta completa até a resolução. | Falha de login completo, detecção de violação de dados ou falha do sistema de receita |
| Gravidade 2 | Incidentes que prejudicam funções críticas ou afetam populações de usuários significativas. Os incidentes de gravidade 2 exigem uma resposta rápida, mas não justificam tirar as pessoas do sono ou cancelar todo o outro trabalho. | Pesquise retornando resultados parciais, relatórios atingindo o tempo limite ou falhas de integração com soluções alternativas. |
| Gravidade 3 | Incidentes que afetam a funcionalidade limitada ou pequenas populações de usuários. Os incidentes de gravidade 3 recebem atenção no horário comercial. | Usuário único com problemas, problemas estéticos da IU ou pequenas inconsistências de dados. |

Estabeleça procedimentos de resposta a incidentes claros, incluindo quem responde, como escalar, qual ritmo de comunicação manter e como coordenar entre equipes. Documente procedimentos em manuais que os engenheiros na chamada podem seguir durante incidentes de alto estresse. Knowledge tribal indocumentado cria atrasos de resposta enquanto as pessoas descobrem quem ligar e quais etapas tomar.

#### Chamada e escalação

- **Rotação sob chamada:** distribui a carga operacional entre os membros da equipe em vez de queimar alguns heróis que respondem a cada incidente. Os requisitos de cobertura de balanceamento de rotações sob chamada (sempre alguém disponível), equidade (todos compartilham o fardo) e sustentabilidade (pessoas precisam de tempo de recuperação após incidentes intensos).

Estruture rotações na chamada com transferências claras e responsabilidades documentadas. A chamada inicial primária lida com a resposta inicial, a chamada secundária fornece escalonamento quando a chamada primária precisa de assistência ou assume o controle se a chamada primária não estiver disponível. Turnos sob chamada devem ter o tamanho certo. Por exemplo, comece com uma semana e não exceda mais de duas semanas. Turnos menores criam uma alternância constante de contexto, enquanto turnos mais longos aumentam o risco de burnout. Agende rotações permitindo planejamento antecipado de obrigações pessoais.

- **Caminhos de escalada:** definir quando e como envolver recursos adicionais. Limpar os critérios de escalação evita dois modos de falha: escalonamento prematuro, que desperdiça tempo do engenheiro sênior em problemas que os juniores podem lidar, e escalonamento atrasado, em que os juniores lutam com problemas além de sua experiência enquanto a assistência especializada fica ociosa. Os critérios de escalação geralmente se enquadram em três categorias: acionadores baseados em tempo, como 30 minutos sem progresso; acionadores de complexidade, como um problema que requer conhecimento que não está atualmente em chamada; e acionadores de gravidade, como incidentes de Gravidade 1, que sempre se escalam para liderança.

Forneça aos engenheiros sob chamada o acesso, as ferramentas e as informações necessárias. O status na chamada sem acesso de produção cria frustração e estende a duração do incidente enquanto as pessoas aguardam o acesso. Os kits de ferramentas na chamada incluem credenciais de acesso de produção, acesso ao manual de execuções, links do painel de monitoramento, contatos de escalação, procedimentos de suporte ao fornecedor e modelos de comunicação.

Compense o dever na chamada de maneira justa. O trabalho sob chamada interrompe o tempo pessoal e cria estresse. As abordagens de compensação incluem remuneração adicional, folga no local ou créditos de rotação reduzindo outras responsabilidades. Sem uma compensação justa, as rotações na chamada criam ressentimento e os engenheiros de qualidade saem para organizações respeitando o equilíbrio entre vida pessoal e profissional.

#### Revisões pós-incidente

- **Postmortems sem culpa:** extrair o máximo de aprendizado de incidentes sem criar medo que impeça discussão honesta. A cultura impecável reconhece que as pessoas cometem erros em sistemas complexos e se concentra em melhorias do sistema que impedem incidentes futuros, em vez de punir indivíduos por incidentes passados.

Realize trabalhos posteriores para todos os incidentes de Gravidade 1 e Gravidade 2 e para qualquer incidente revelando novos padrões ou problemas sistêmicos. O momento pós-mortem é crítico: Realizar a revisão muito cedo corre o risco de informações incompletas, enquanto realizá-la tarde demais corre o risco de memórias esmaecerem. Agende trabalhos posteriores dentro de uma janela razoável (24 a 48 horas) após a resolução do incidente, permitindo tempo para coleta de dados enquanto os detalhes permanecem atualizados.

Documentar postmortems na captura de formato consistente:

- **Tempo:** Sequência cronológica de eventos da detecção inicial até a resolução. Inclua carimbos de data e hora, ações realizadas, resultados observados e decisões tomadas. A reconstrução da linha do tempo revela a eficácia da resposta e identifica atrasos.
- **Causa raiz:** Fraqueza do sistema subjacente que permitiu a ocorrência de incidentes. Ir além da causa próxima (o acionador imediato) para a causa sistêmica (a lacuna de projeto ou processo que fez o acionador consequente). "O engenheiro implantou código ruim" é a causa próxima. "O pipeline de implementação não tem teste automatizado para capturar essa classe de erro" é a causa sistêmica.
- **Impacto:** Duração do impacto do usuário, contagem de usuários afetados, impacto de receita, preocupações de integridade de dados e dano à reputação. Impacto quantificado orienta a priorização do trabalho de prevenção: prevenir incidentes com impacto de US$ 100 mil merece mais investimento do que prevenir incidentes de impacto de US$ 1 mil.
- **Prevenção:** Itens de ação específicos que impedem a recorrência. Os itens de prevenção efetivos são concretos e incluem ação, designado e conclusão agendada. Por exemplo, adicione o teste de fumaça de integração ao pipeline CI, proprietário: Jane e preencha por: sprint seguinte. Itens de prevenção vazios, como "melhorar o teste", são ignorados porque ninguém sabe que ação realizar.
- **Melhoria da detecção:** Como detectar incidentes semelhantes mais rapidamente. Os incidentes descobertos por meio de relatórios de usuários indicam lacunas de monitoramento. Os itens de melhoria podem incluir novos alertas, melhor instrumentação ou monitoramento sintético para caminhos críticos.

Compartilhe descobertas pós-mortem amplamente. O aprendizado organizacional requer compartilhamento além da equipe imediata. Postmortems compartilhou Knowledge distribuído em toda a empresa sobre o comportamento do sistema, padrões de falha comuns e procedimentos de resposta eficazes. Os postsortems públicos (publicados externamente) demonstram transparência e ajudam os clientes a entender o compromisso com a qualidade do serviço.

| Fase | Aspecto | Compromissos |
| :---- | :---- | :---- |
| **Lean Otimizado** – Resolva incidentes por meio de uma responsabilidade clara. | Uma pessoa é proprietária da resposta de incidente, trabalhando em manuais de execução para os principais modos de falha. A detecção é orientada pelo usuário e é executada por meio do suporte da plataforma. | Maior carga operacional, sem rotação para a equipe. A recuperação depende da disponibilidade e Knowledge de uma pessoa que cria um único ponto de falha. |
| **Escala Otimizada** – Responda de maneira previsível, independentemente de quem está na chamada. | Uma rotação na chamada compartilhada com níveis de gravidade definidos, metas de tempo de resposta por nível, acionadores de escalação documentados e acesso na chamada e ferramentas provisionados antecipadamente. | Resposta previsível desacoplada de qualquer indivíduo, com mecanismos de escalação. Exige que a equipe mantenha a rotação e a disciplina para manter os manuais de execução e o acesso atualizados. |
| **Governação Otimizada** – Cumpra metas de recuperação comprometidas e exerça-as. | Recuperação medida em relação a objetos de tempo de recuperação confirmados (RTOs), tratamento de incidentes e comunicação registrados e auditáveis, resposta coordenada em uma empresa e notificação regulatória ou contratual integrada ao procedimento. | Recuperação provável contra compromisso e obrigação atendida sob auditoria. Contra a sobrecarga de coordenação da resposta corporativa e o peso do processo que a governança de incidentes formal adiciona a cada evento. |

### Melhoria contínua

A excelência operacional é uma prática contínua que requer investimento contínuo em medição, aprendizado e melhoria. Equipes que tratam operações como uma configuração única se degradam ao longo do tempo à medida que os sistemas se tornam mais complexos e o Knowledge operacional difunde. Equipes que aceitam melhoria contínua ampliam a funcionalidade operacional composta, proporcionando valor crescente com esforço sustentável.

#### Métricas operacionais e DORA

 As métricas DORA, do programa DevOps Research and Assessment (DORA), com base no Relatório de desenvolvimento de software assistido por IA de 2025, fornecem medidas validadas pela pesquisa de entrega de software e desempenho operacional. Equipes com alto desempenho de entrega apresentam resultados significativamente melhores nas seguintes cinco principais métricas:

A DORA organiza essas cinco métricas em dois fatores: taxa de transferência e instabilidade. O **throughput** consiste no tempo de processamento de alterações, na frequência de implantação e no tempo de recuperação da implantação com falha. A **Instabilidade** tem as métricas de taxa de falha de alteração restante e de taxa de retrabalho, que mede o desempenho dessas implementações.

- **Frequência de implantação:** mede a frequência com que você libera para produção. As equipes com movimento mais rápido são implementadas sob demanda, geralmente várias vezes por dia. A implantação frequente permite um feedback rápido, reduz o risco de implantação por meio de alterações menores e se correlaciona com uma entrega de recursos mais rápida. A baixa frequência de implantação indica uma dor de implantação que as equipes evitam, criando um ciclo vicioso em que uma implantação infrequente torna cada implantação mais arriscada.
- **Tempo de processamento para alterações:** mede o tempo do compromisso de código até a implantação de produção. O tempo de processamento de subdia é um forte sinal de entrega de alto desempenho e o tempo de processamento de subhora indica uma capacidade de entrega excepcional. Os tempos de processamento curtos permitem uma resposta rápida às necessidades do usuário, ameaças da concorrência e vulnerabilidades de segurança. Tempos de processamento longos indicam sobrecarga excessiva do processo, automação insuficiente ou disfunção organizacional.
- **Alteração da taxa de falha:** mede a porcentagem de implantações que causam incidentes de produção que exigem remediação. As equipes mais confiáveis mantêm essa taxa consistentemente baixa, uma pequena fração de todas as implantações. Uma alta taxa de falha indica testes insuficientes, validação de implementação inadequada ou mudanças precipitadas sem verificações de qualidade adequadas.
- **Tempo de recuperação de implementação com falha (FDRT):** mede a rapidez com que você se recupera de uma implantação com falha que requer intervenção imediata. A recuperação em menos de uma hora é um forte sinal de vencimento da entrega. Tempos de recuperação curtos indicam resposta de incidente madura, recursos de reversão eficazes e manuais de execução bem praticados. Tempos de recuperação longos indicam validação de implementação insuficiente, falta de reversão automatizada ou propriedade não clara de incidentes de produção.
- **Taxa de retrabalho de implementação:** mede a frequência com que implantações não planejadas ocorrem devido a um incidente de produção. Uma taxa de retrabalho baixa indica versões estáveis e bem testadas que não geram trabalho de remediação posterior. Uma alta taxa de retrabalho indica que os incidentes de produção estão gerando rotineiramente implantações de emergência, sinalizando lacunas em testes pré-produção, validação de versão ou práticas de gerenciamento de mudanças.

Meça métricas DORA continuamente e trace tendências ao longo do tempo. As trajetórias de melhoria são mais importantes do que valores absolutos. Uma equipe que está melhorando de implantações mensais para implantações semanais enquanto mantém a qualidade demonstra o progresso. Acompanhe métricas em painéis operacionais visíveis para toda a organização, criando transparência sobre o desempenho operacional e o progresso em relação às metas de melhoria.

#### Retrospectivas e revisões

- **Retrospectivas de sprint:** extrair o aprendizado do trabalho recente, incluindo incidentes operacionais, desafios de implementação, atrito de processo e dinâmica da equipe. As retrospectivas devem ocorrer regularmente (todos os sprints ou mensalmente) criando um ritmo para reflexão contínua em vez de esperar por crises.

Execute retrospectivas usando formatos estruturados que incentivam a participação e resultados acionáveis. Os formatos comuns incluem:

- Iniciar/Parar/Continuar – o que devemos começar a fazer, parar de fazer, continuar a fazer?
- Mal-satisfeito/Feliz – reflexão emocional sobre experiências recentes
- Linha do tempo – reconstruir eventos de sprint e identificar padrões).

Converta percepções retrospectivas em itens de ação concretos com proprietários e datas de conclusão. Retrospectivas que geram discussão longa, mas nenhuma ação, desperdiçam tempo e geram cinismo. Retrospectivas efetivas produzem 2-3 melhorias acionáveis por sessão. Acompanhe a conclusão do item de ação em retrospectivas que mantêm as equipes responsáveis pelo acompanhamento. Certifique-se de fazer a rotação dos facilitadores para evitar que uma única pessoa domine a discussão.

- **Revisões operacionais:** avalie a integridade operacional agregada por meio de análises de negócios trimestrais ou mensais. As análises operacionais examinam dados de tendência, comparam-se com objetivos, identificam oportunidades de melhoria e alocam o investimento em melhoria. Essas revisões também engajam a liderança, protegendo recursos para trabalho de melhoria operacional que compete com o desenvolvimento de recursos.

Inclua métricas operacionais em revisões:

- **Disponibilidade:** Real versus alvo, por jornada do usuário e geral
- **Desempenho:** Tendências de latência, por percentil e fluxos críticos
- **Incidentes:** Contagem por gravidade, tempo médio para detectar, tempo médio para resolver
- **Segurança da implementação:** Frequência, taxa de sucesso, frequência de reversão
- **Carga operacional:** Páginas sob chamada, intervenções manuais, horário de trabalho

As revisões criam responsabilidade pela excelência operacional, em vez de tratar as operações como trabalho em segundo plano invisível que recebe atenção apenas durante as crises. Revisões operacionais regulares sinalizam o compromisso organizacional com operações sustentáveis.

#### Revisões de engenharia

Os retrospectivos analisam como o trabalho recente foi, e as análises operacionais relatam a saúde agregada da liderança. As análises de engenharia são o ritmo recorrente em que a equipe transforma sinais operacionais em decisões de entrega. Eles ficam entre si, conectando os painéis, tendências de incidentes e orçamentos de erro que o sistema produz aos planos de versão e prioridades de pendências que a equipe se compromete. Executar essa revisão mantém a integridade operacional de propriedade das pessoas que estão fazendo o trabalho, tornando-a uma parte integrada do planejamento, em vez de uma reflexão posterior.

- **Planejamento de lançamento:** Trate a prontidão operacional como uma entrada de primeira classe junto com o escopo do recurso, as alterações de sequência para limitar o raio de explosão e retenha as versões quando o orçamento de erro for esgotado. Dessa maneira, a disciplina da implementação e as prioridades de negócios são reconciliadas deliberadamente, não sob pressão de prazo.
- **Triagem de pendências:** Coloque o trabalho operacional (por exemplo, itens de ação de incidente, tarefas de prevenção, débito técnico, lacunas de monitoramento) na mesma pendência que o trabalho de recurso para que ele compete pela capacidade. A triagem regular atribui proprietários e prioridade, fechando o loop de trabalhos posteriores a trabalhos confirmados.

#### Revisões de prontidão operacional

- As **Revisões de prontidão operacional** (ORRs) avaliam se os novos recursos ou sistemas atendem aos requisitos operacionais antes do lançamento da produção. Os ORRs evitam desastres operacionais capturando lacunas operacionais durante o desenvolvimento quando as correções são mais baratas do que a remediação pós-lançamento.

Realize ORRs antes do lançamento da produção de novas soluções, principais recursos ou alterações arquitetônicas com implicações operacionais. O momento da ORR é importante: muito cedo e a implementação permanece incompleta, muito tarde e preocupações operacionais parecem bloqueadores de implementação causando pressão para ignorar correções.

Estas são as preocupações e perguntas a serem consideradas ao realizar uma ORR:

- **Monitoramento e alerta:** Métricas suficientes são instrumentadas? Existem alertas para cenários de falha? Os painéis estão configurados para mostrar o status de saúde?
- **Documentação:** Existem manuais para operações comuns? A arquitetura está documentada, permitindo que os respondentes entendam o sistema? Os procedimentos de escalação estão claros?
- **Implantação e reversão:** A implantação pode ser executada com confiança? Existe um procedimento de reversão? A implantação foi validada no preparo?
- **Desempenho e escalabilidade:** As metas de desempenho foram validadas sob carregamento realista? Há espaço para crescimento? Há riscos de limite do controlador?
- **Segurança e conformidade:** As análises de segurança foram concluídas? Os requisitos de auditoria são atendidos? O controle de acesso corresponde aos requisitos?
- **Dependências:** Dependências externas são identificadas? Os parceiros de integração têm SLAs? Há um comportamento de fallback para falhas de dependência?

Lançamento da produção do gate na conclusão do ORR. As equipes levam as preocupações operacionais a sério quando se tornam requisitos de implantação em vez de esforços recomendáveis. Os portões ORR impedem o acúmulo de débito operacional que torna cada vez mais difícil a excelência operacional futura.

#### Loops de feedback e cultura de aprendizado

As organizações de aprendizado capturam sistematicamente a experiência operacional e a convertem em práticas aprimoradas. A cultura de aprendizado depende de: segurança psicológica, de modo que as pessoas possam relatar problemas sem medo; medição, de modo que os dados possam revelar padrões; e engajamento, de modo que a liderança aloque tempo para melhoria.

- **Segurança psicológica:** permite discussão honesta de problemas, erros e quase erros sem medo de punição. Equipes sem segurança psicológica ocultam problemas até serem catastróficos, impedindo intervenção precoce. Crie segurança psicológica por meio de trabalhos pós-mortemas impecáveis, comemorando a descoberta de problemas e a vulnerabilidade de modelagem de liderança discutindo seus próprios erros.
- **Medida:** torna o estado operacional visível. Métricas operacionais, tendências de incidentes, indicadores de DORA e pontuações de satisfação do usuário revelam o desempenho das operações em relação ao desempenho desejado. A medição permite a priorização objetiva do trabalho de melhoria com base no impacto, em vez de reclamações mais altas ou incidentes mais recentes.
- **Tempo de melhoria:** reconhece que a excelência operacional requer investimento. Equipes que gastam 100% da capacidade em recursos não têm tempo para melhoria operacional, criando débito técnico e operacional que, por fim, força a resposta à crise. Reserve intencionalmente a capacidade de engenharia para melhoria operacional, redução de débito técnico, investimento em ferramentas e automação. Essa disciplina evita degradação de longo prazo enquanto habilita a velocidade de recurso sustentável.

Crie loops de feedback conectando a experiência operacional a decisões de design. Quando os incidentes revelam fraquezas arquitetônicas, priorize melhorias arquitetônicas para evitar incidentes semelhantes. Quando o monitoramento revela uma degradação de desempenho, priorize o trabalho de otimização. Quando falhas de implementação revelarem lacunas de teste, priorize melhorias na cobertura de teste. Os loops de feedback criam ciclos virtuosos em que as operações melhoram continuamente em vez de diminuir gradualmente.

| Fase | Aspecto | Compromissos |
| :---- | :---- | :---- |
| **Lean Otimizado -** Melhore a experiência operacional direta. | Revisão informal. Retrospectivas após incidentes e versões, melhorias rastreadas como pendências, estado operacional avaliado com base em sinais nativos e observação direta. | Na menor sobrecarga, o aprendizado acontece perto do trabalho. A melhoria é reativa e desigual, depende de quem se lembra do que, e a degradação é invisível até que apareça como um incidente. |
| **Otimizada em escala -** Melhore com base em tendências medidas. | Melhoria medida. DORA e métricas operacionais mudaram de tendência ao longo do tempo, análises operacionais agendadas em relação a objetivos e um ORR gerando novos lançamentos. | Priorização de objetivo dos dados de tendência e lacunas operacionais capturadas antes do lançamento. Exige a instrumentação para calcular as métricas e o tempo de espera para revisar e agir com base nelas. |
| **Governação Otimizada -** Melhore para um padrão comprometido em toda a empresa. | Melhoria governada. Métricas operacionais relatadas à liderança em relação a metas confirmadas, uma alocação de capacidade protegida para trabalho operacional e padrões de melhoria aplicados de maneira consistente em toda a empresa. | Melhorias sustentáveis e responsáveis exigem investimento e compromisso contínuos. |

## Lista de verificação de resumo

A Excelência operacional exige projetar soluções para capacidade de observação, implantar por pipelines automatizados, responder de modo eficaz a incidentes e aprender continuamente com a experiência operacional. Revise esta lista de verificação para avaliar sua maturidade operacional:

**Observabilidade e monitoramento**

- A solução inclui IDs de correlação de captura de registro abrangente para rastreamento distribuído
- Monitoramento de evento habilitado e Arquivos de log de evento são exportados para plataforma externa para retenção além dos limites nativos
- Proactive Monitoring configurado com limites ajustados para a linha de base da organização
- Linhas de base do Centro de escala estabelecidas e revisadas após cada versão
- Configurar exportações da Trilha de auditoria para retenção além de 180 dias
- Trilha de auditoria de campo habilitada para campos de dados sigilosos e regulados ]
- As verificações da Detecção de dados identificam e categorizam dados confidenciais em campos, com descobertas levando à classificação e remediação de conformidade
- Verificação de integridade revisada trimestralmente em relação à linha de base de segurança com as descobertas remediadas por prioridade de risco
- Processos críticos do usuário instrumentados com marcadores de marco e monitoramento de taxa de sucesso
- O monitoramento de integração rastreia a integridade bidirecional de todas as dependências externas
- Objetivos de nível de serviço definidos para disponibilidade, latência, taxa de sucesso e taxa de transferência
- A arquitetura de alerta inclui níveis de gravidade, contexto acionável e escalonamento claro

**Práticas DevOps**

- Controle de versão de todos os metadados habilitando compilações reproduíveis da origem
- Organizações teste ou sandboxes do desenvolvedor oferecem suporte ao desenvolvimento isolado
- As alterações de configuração seguem o mesmo processo de revisão que as alterações de código
- A detecção de desvio de configuração é executada trimestralmente com a remediação documentada
- A estratégia de sandbox inclui ambientes de desenvolvedor, integração, preparação e treinamento
- Atualização de sandbox e carregamento de dados automatizado
- O pipeline CI valida cada confirmação com testes automatizados
- Ramificação principal protegida exige o sucesso do CI antes da mesclagem
- O pipeline de CD é implementado por meio de ambientes com validação progressiva
- A validação da implementação é executada antes da implementação de produção
- O monitoramento de implementação rastreia as principais métricas durante e após as implementações
- Procedimentos de documento de manuais de implementação, validação e reversão
- A pirâmide de teste inclui testes de unidade, testes de integração e testes de ponta a ponta
- Execução de teste automatizada no pipeline de CI
- Revisão de código requer duas aprovações com critérios de revisão explícitos
- Solicitações de pull mantidas pequenas (200-400 linhas) para análise aprofundada

**Automação e eficiência**

- Automação declarativa usada quando aplicável (fluxo, fórmula, validação, aprovações)
- Fluxos projetados modularmente com subfluxos reutilizáveis
- Estrutura do acionador fornece uma estrutura consistente para automação do Apex
- Trabalhos em lote implementam idempotência e registro abrangente
- Trabalhos agendados são executados durante períodos de baixo tráfego com monitoramento
- Eventos de plataforma habilitam a arquitetura acionada por evento para processamento assíncrono
- Esquemas de evento projetados para estabilidade com estratégia de controle de versões
- A visibilidade operacional de automação inclui registro, monitoramento e alerta

**Gerenciamento de incidentes**

- O monitoramento automatizado fornece detecção de incidentes primários
- Níveis de gravidade do incidente definidos com requisitos de tempo de resposta claros
- Procedimentos de resposta a incidentes documentados em manuais
- A rotação na chamada distribui a carga operacional de modo justo entre a equipe
- Caminhos de escalação claros com acionadores baseados em tempo e baseados em complexidade
- Os engenheiros sob chamada têm acesso, ferramentas e informações necessárias
- Débito sob chamada compensado de maneira justa
- Pós-mortems inocentes realizados para todos os incidentes de gravidade 1 e 2
- Linha do tempo do documento de postmortems, causa raiz, impacto, melhoria de detecção e ações de prevenção específicas
- Descobertas pós-mortem compartilhadas amplamente para aprendizado organizacional

**Melhoramento contínuo**

- Métricas de DORA rastreadas continuamente (frequência de implementação, tempo de processamento, taxa de falha de alteração, tempo para restaurar, taxa de retrabalho)
- Os retrospectivas de sprint ocorrem regularmente com formato estruturado e resultados acionáveis
- As análises operacionais avaliam a saúde agregada trimestralmente ou mensalmente
- Lançamento da produção do gate de Revisões de prontidão operacional de novos recursos
- Segurança psicológica permite discussão honesta de problemas e erros
- Capacidade de engenharia deliberadamente reservada para melhoria operacional
- Os loops de feedback conectam a experiência operacional a melhorias de design
- Excelência operacional vista como responsabilidade de todos, não apenas da equipe de operações


<p align="center"><a href="https://docs.google.com/forms/d/e/1FAIpQLScacjCLn1mSuhkcjsaqqhDZv36Dw1R-LD8QV1k-i5s5mSjeXQ/viewform">Compartilhe seu feedback sobre o Framework bem-construído.</a></p>
