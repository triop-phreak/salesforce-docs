---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 47a0ef676051036b5f0c1533514d07952e68687581ebbb70f294eaaea08655be
title: Aproveitando o MuleSoft e o Informatica
collection: architect
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/architect/next/pt-br/fundamentals/guides/integration-informatica-mulesoft.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/pt-br/fundamentals/guide/integration-informatica-mulesoft.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 98c491c9d2ef948d1d8bf4925577626947180e254a5f80d773c818e0ae2ce81f
products:
  - Fundamentos
  - Architect Site Content Repo
updated_at: 2026-04-01T00:00:00Z
---
# Aproveitando o MuleSoft e o Informatica: "Melhor juntos"

Este documento fornece uma estrutura para conectividade de aplicativo em tempo real e gerenciamento de dados usando o MuleSoft e o Informatica.

## Uma estrutura para conectividade de aplicativo em tempo real e gerenciamento de dados

## Visão geral

A MuleSoft e a Informatica fornecem os pilares fundamentais para uma estratégia de integração moderna e de alto desempenho. Embora ambos residam no mesmo ecossistema, eles resolvem desafios arquitetônicos distintos. As principais empresas implementam essas plataformas em conjunto para criar uma estrutura abrangente "Melhor juntos" que atenda a todo o espectro de dados e necessidades de aplicativos.

As organizações mais ágeis têm sucesso ao desacoplar o gerenciamento de dados da conectividade do aplicativo. A MuleSoft e a Informatica atuam como parceiros especializados. O MuleSoft oferece experiências de aplicativo interativas seguras e de alto desempenho por meio de uma arquitetura baseada em serviço, enquanto o Informatica garante a integridade, a qualidade e a governança de dados em escala maciça. Os arquitetos aproveitam ambos para aplicar o mecanismo certo ao padrão de integração certo, otimizando para desempenho e escalabilidade de longo prazo.

## Produtos no escopo

<table style="border:none;width:100%">
  <tbody>
    <tr style="border:none">
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://architect.salesforce.com/ns-assets/logos/mulesoft-new.png" alt="MuleSoft"></td>
      <td style="vertical-align:middle;border:none;padding:0.25rem 0">A <a href="https://www.salesforce.com/mulesoft/">MuleSoft</a> é a plataforma de integração líder da Salesforce. Permite que as organizações conectem aplicativos, dados e dispositivos em ambientes locais e de nuvem. O MuleSoft fornece a TI as ferramentas para desbloquear dados entre sistemas, desenvolver estruturas de integração e automação escalonáveis e criar experiências diferenciadas e conectadas rapidamente.</td>
    </tr>
    <tr style="border:none">
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://architect.salesforce.com/ns-assets/logos/informatica.png" alt="Informatica"></td>
      <td style="vertical-align:middle;border:none;padding:0.25rem 0">A <a href="https://www.informatica.com/salesforce.html">Informatica</a> é uma plataforma líder de gerenciamento e integração de dados corporativos. Ela ajuda as organizações a coletar, gerenciar, integrar e analisar dados de várias fontes. Ele usa processos ETL (extrair, transformar, carregar) para fornecer os dados conectados e confiáveis necessários para capacitar agentes de IA autônomos e análise moderna.</td>
    </tr>
  </tbody>
</table>

## Capturas

**Usar a MuleSoft e a Informatica como parceiros especializados.** A MuleSoft e a Informatica são dois pilares fundamentais de uma estratégia de integração moderna. Empresas sofisticadas exigem ambos para atender a necessidades arquitetônicas complexas. Essas plataformas fornecem valor máximo quando usadas lado a lado. Essa abordagem combinada desconecta a conectividade do aplicativo do gerenciamento de dados, garantindo que os arquitetos escolham a plataforma e o padrão certos para escalabilidade de longo prazo.

**MuleSoft lidera padrões de conectividade de aplicativos:**

* **Mediação e governança da API em tempo real**: O MuleSoft fornece a base para uma abordagem de conectividade conduzida por API. Ele gerencia e protege interações síncronas e assíncronas por meio de APIs de experiência, processo e sistema.

* **Manuseio e orquestração de eventos**: O MuleSoft consome e publica eventos em filas externas e no Salesforce. Ele orquestra processos de negócios complexos de várias etapas em que controle de fluxo, latência e correção transacional são essenciais.

* **Confiabilidade transacional:** O MuleSoft garante a integridade dos dados em transações de curta duração (por exemplo, criar um registro do cliente em sistemas de CRM e ERP) em que falhas exigem reversão imediata ou tratamento de erros específicos.

* **Agente de IA e automação de fluxo de trabalho:** O MuleSoft Agent Fabric oferece suporte a vários pilares para a empresa agente (descoberta, orquestração, governança e capacidade de observação) com produtos incluídos em sua plataforma MuleSoft Anypoint.

**A Informatica lidera padrões de gerenciamento de dados.**

* **Movimento e transformação de dados em grande escala**: O Informatica otimiza os processos Extrair, transformar, carregar (ETL) ou Extrair, carregar, transformar (ELT) para conjuntos de dados massivos, o domínio tradicional de armazenamento de dados e ingestão de data lake.

* **Qualidade dos dados, linhagem e governança**: O Informatica fornece recursos de nível corporativo para qualidade de dados e perfilamento. Ele rastreia a linhagem de dados da origem ao consumo e impõe políticas de governança de dados de longa duração em toda a empresa.

* **Gerenciamento de Dados (MDM)**: A Informatica cria e mantém a "única fonte da verdade" das principais entidades de dados (Cliente, Produto, Fornecedor e outros) consolidando dados de sistemas diferentes.

**Estratégia de Integração**: Ao selecionar MuleSoft ou Informatica, uma empresa deve primeiro avaliar a estratégia de integração necessária para o caso de uso. Eles devem avaliar se o projeto prioriza a consistência dos dados ou a exposição ao serviço. A resposta determina qual plataforma fornece a base da estrutura de funcionalidade de integração.

**Seleção de plataforma**: Os arquitetos devem avaliar o requisito primário do caso de uso. Processos interativos compostos por serviços independentes exigem o MuleSoft. Por outro lado, a movimentação, a transformação e o gerenciamento de dados em massa exigem Informatica. Arquiteturas complexas podem exigir ambos.

## MuleSoft e Informatica: Melhor juntos

Para ter sucesso na nova era de agência, as empresas devem atender a dois requisitos essenciais:

1. **Conectividade dinâmica:** É nisso que o MuleSoft se destaca. Ele fornece a camada de orquestração em tempo real. Gerencia a conexão estatal de aplicativos, APIs e agentes para dar suporte a processos de negócios. O MuleSoft permite que todo o ecossistema responda imediatamente a um momento comercial.
2. **Contexto confiável (dados confiáveis):** Esse é o ponto forte da Informatica. O Informatica fornece a camada de gerenciamento de dados. Ele executa a ingestão e a replicação de dados em grande escala, ao mesmo tempo que fornece a camada de Trust crucial para governar, dominar e garantir a alta qualidade e confiabilidade dos dados.

<img src="https://architect.salesforce.com/ns-assets/better-together-slide.png" alt="MuleSoft e Informatica melhor juntos diagrama" style="width:100%;border:1px solid #e5e5e5;margin-top:1rem;margin-bottom:1rem" />

As seções a seguir demonstram como a MuleSoft e a Informatica trabalham juntas nos principais pilares fundamentais: Integração, Gerenciamento de dados e Orquestração e governança do agente.

### Integração: Fazer a ponte entre silos de dados e aplicativo

Para cada empresa moderna, operações bem-sucedidas dependem da integração de aplicativos e planos de dados. As plataformas de integração de aplicativo e de integração de dados são complementares, não intercambiáveis. A tentativa de aproveitar um sem o outro cria pontos cegos operacionais e gargalos.

As falhas das abordagens de integração em silos estão claras.

**1\. Integração de aplicativos sem robusta governança de dados**

Conectar aplicativos, ou integração de aplicativos, permite que a empresa mova processos e transações rapidamente entre sistemas. No entanto, se essa camada de execução não tiver uma visualização unificada, governada e confiável dos dados subjacentes, as ações resultantes, não importa quão rápida, serão baseadas em informações fragmentadas, inconsistentes ou obsoletas.

As organizações podem orquestrar processos rapidamente, mas sem dados confiáveis, as decisões permanecem de alto risco. Interações inconsistentes com o cliente, gerenciamento de inventário e relatórios financeiros se originam de uma falta de "única fonte da verdade", levando a ineficiências e exposição regulatória.

A MuleSoft mitiga esse risco fornecendo a conformidade pronta para uso para setores altamente regulamentados, com certificações ativas, incluindo FedRAMP, ISMAP, HITRUST, SOC 1/2/3 e ISO 27001\. No entanto, mesmo quando a camada de aplicativo se comunica com segurança, ela ainda pode compartilhar dados incoerentes.

**2\. Integração de dados e gerenciamento sem integração de aplicativo ágil**

Priorizar plataformas de gerenciamento e integração de dados, especialmente por meio de um poderoso armazém de dados ou sistema de gerenciamento de dados mestre (MDM), é essencial para limpar, padronizar e unificar dados. Estas plataformas criam uma única fonte da verdade: uma visualização confiável e holística de entidades como clientes, produtos ou fornecedores.

Embora os dados sejam limpos, consolidados e confiáveis, os mecanismos para injetar sua inteligência derivada de volta em processos de negócios ativos e aplicativos voltados para o cliente são lentos ou inexistentes. Sem a integração do aplicativo, a empresa não pode traduzir uma única fonte da verdade em ação em tempo real. Dados de alta qualidade ficam em segundo plano, não conseguindo influenciar uma decisão de vendas no momento, uma interação de serviço personalizada ou um ajuste crítico da cadeia de abastecimento. A inteligência existe, mas o pipeline operacional permanece bloqueado.

**A Solução Holística: MuleSoft e Informatica juntos**

A MuleSoft e a Informatica fornecem uma estrutura unificada líder do setor para operações de negócios orientadas por dados.

Esse alinhamento arquitetônico garante que:

* **Ação em tempo real**: O MuleSoft fornece o mecanismo ágil para expor esses dados confiáveis por meio de APIs seguras. Por meio da conectividade conduzida por API, ela integra a única fonte da verdade da Informatica diretamente a aplicativos e processos de negócios essenciais. Isso permite que a empresa aja em tempo real com base na fonte única da verdade fornecida pela Informatica.

* **Contexto confiável**: A Informatica, como a líder em gerenciamento de dados na nuvem, garante que os dados que fluem pela empresa sejam limpos, consistentes, regulados e em conformidade. Ele cria um contexto confiável dominando dados, habilitando a garantia de qualidade e facilitando a governança de dados corporativos.

##### O momento "Dados para agente"

Essa integração permite que os clientes controlem o momento de dados para agente. Esta é a meta final: quando um funcionário (agente) ou um sistema automatizado precisar agir, o sistema fornecerá instantaneamente o contexto completo, confiável e em tempo real necessário para o sucesso. Essa poderosa sinergia transforma dados de um mero ativo histórico em um fluxo de inteligência dinâmico e acionável, gerando resultados de negócios superiores e vantagem competitiva.

#### MuleSoft para integração de aplicativo

O MuleSoft fornece um ciclo de vida completo de integração desenvolvido com IA. Com o MuleSoft Vibes, os desenvolvedores podem usar avisos de linguagem natural para projetar APIs, criar integrações e gerar testes de unidade. A plataforma oferece suporte ao desenvolvimento em qualquer IDE, incluindo cursor ou VSCode, usando servidores MCP locais para acelerar a entrega.

A arquitetura se concentra na conectividade extensível: uma ponte universal que conecta agentes de IA, aplicativos SaaS, sistemas legados e parceiros. Essa única plataforma garante que qualquer ativo possa dar suporte ao negócio em tempo real, independentemente de onde o ativo está.

Conectividade sem supervisão cria risco. É por isso que permitimos que as equipes registrem, protejam e observem cada ativo e aplicativo. Ao fornecer um conjunto de ferramentas abrangente de IA, fornecemos a TI a visibilidade e as proteções para gerenciar o ciclo de vida do aplicativo com total confiança.

O MuleSoft também oferece suporte ao ecossistema mais amplo com B2B e EDI corporativos. Essa integração simplifica o gerenciamento de parceiros enquanto mantém a conformidade de ponta a ponta.

Por fim, a MuleSoft garante que todas as partes da empresa não sejam apenas conectadas, mas governadas e prontas para agir em tempo real.

#### Informatica para integração de dados

Velocidade de negócios exige uma base de Trust. A Informatica garante que a empresa aja com base em dados confiáveis e de alta qualidade, evitando a responsabilidade por percepções rápidas, mas não confiáveis.

A plataforma Informatica pode transformar dados brutos em ativos prontos para a empresa. Seu ambiente com pouco código facilita a escala instantânea sem aumentar o número de funcionários. Com mais de 300 conectores pré-criados compatíveis com todos os estilos de integração, incluindo ETL, ELT e ETL reverso, ele pode integrar, controlar e preparar praticamente qualquer dado existente para iniciativas conduzidas por IA.

### A base confiável de gerenciamento de dados para IA

O Informatica é a potência de gerenciamento de dados, essencial para o sucesso da IA. Ele fornece um conjunto completo de recursos, do catálogo à governança, que transforma as organizações de avançadas em dados para orientadas por percepções.

A IA é tão eficaz quanto os dados que a alimentam, e, para a maioria das organizações, esses dados são isolados, duplicados e inconsistentes. Isso representa um risco significativo, pois dados "sujos" levam a uma saída de IA não confiável.

É nisso que o MDM do Informatica se destaca. Em vez de apenas conectar dados, nós os unificamos. Ele divide silos desconectados para criar uma visão completa de clientes, produtos e fornecedores, estabelecendo uma única fonte confiável da verdade. Essa visualização unificada permite que as equipes tomem decisões conduzidas por IA com confiança sem debater a precisão dos dados.

A Informatica é crucial para iniciar a IA e expandir uma base de IA confiável em toda a empresa.

O melhor de tudo é que a Informatica automatizou o trabalho de trabalho pesado. Com o CLAIRE GPT, a plataforma simplifica os processos de correspondência, mesclagem e governança. Isso fornece uma única fonte de verdade aos clientes a velocidade do Lightning, ao mesmo tempo que elimina o esforço manual.

Alcançar uma única fonte da verdade é a primeira etapa. Conforme os dados fluem para análise, aplicativos e IA, uma preocupação crítica surge para CDOs e CIOs: "Podemos realmente Trust esses dados onde quer que sejam consumidos?"

Na era da IA, a governança e a qualidade dos dados são essenciais. Eles devem ser automatizados e integrados intrinsecamente, uma funcionalidade que o Informatica foi projetado para oferecer. A Informatica incorpora uma camada de Trust, garantindo que os dados sejam precisos e compatíveis antes de chegarem a um painel ou modelo de IA.

O Informatica rastreia não apenas os dados, mas sua linhagem, mostrando com precisão sua origem e histórico de acesso para estabelecer a confiança em sua confiabilidade. Essa certeza é necessária para operar em escala.

Por fim, o Informatica conecta metadados ao contexto de negócios. Quando um cliente inicia um projeto de IA, ele não está apenas se movendo rapidamente, ele está se movendo com certeza absoluta.

### Desbloquear a Enterprise agência

O MuleSoft e o Informatica oferecem funcionalidades de agente complementares. O MuleSoft Agent Fabric serve como o plano de controle unificado, fornecendo governança completa, orquestração e capacidade de observação. Os agentes de dados e servidores MCP da Informatica se conectam a esse tecido, fornecendo acesso a dados confiáveis e ações de dados governadas, como alimentar dados MDM ou metadados do catálogo ao ecossistema.

Juntos, eles permitem que os clientes dimensionem seus investimentos perfeitamente. Para operar esse ecossistema integrado em escala corporativa, o MuleSoft Agent Fabric fornece uma estrutura sistemática de quatro pilares:

1. **Descobrir:** Obtenha visibilidade completa do ecossistema de seus agentes. O Registro do agente e os scanners integrados sincronizam e catalogam automaticamente cada agente A2A e servidor MCP, incluindo ativos Informatica e agentes externos da Amazon Bedrock ou do Google Vertex, garantindo descoberta e reutilização instantâneas.
2. **Orquestra:** Coordene agentes e APIs para executar fluxos de trabalho complexos. O agente de agentes roteia dinamicamente tarefas para o agente ou ferramenta correto, eliminando transferências manuais e transformando agentes individuais dispersos em uma equipe confiável e coordenada.
3. **Governador:** Aplique controle seguro orientado por política a todas as interações. O Trusted Agent Identity e o Flex Gateway aplicam os controles de conformidade e acesso em três níveis: interações de ponta a ponta, solicitações de LLM de camada de modelo e ações de camada de execução.
4. **Observe:** Acompanhe o raciocínio, o desempenho e a colaboração dos agentes em tempo real. O Visualizador do agente e o monitoramento centralizado fornecem transparência completa, permitindo que as equipes de TI validem decisões, detectem anomalias e otimizem os resultados do agente.

A integração do plano de controle da MuleSoft e dos agentes de dados da Informatica fornece uma estrutura unificada para ação governada em tempo real. Essa sinergia capacita a empresa agente ancorando a orquestração ágil em uma base de contexto confiável.

## Saiba mais sobre o MuleSoft e o Informatica

Para criar uma empresa agente resiliente, as organizações devem ir além do tratamento da integração de dados e da integração de aplicativos como esforços isolados. Ao aproveitar o Informatica para gerenciar ativos de dados de alto volume e o MuleSoft para orquestrar fluxos de trabalho de agente e aplicativo em tempo real, as empresas estabelecem uma base segura e escalonável.

Explore os recursos dedicados para cada plataforma para aprofundar sua compreensão. Para saber mais sobre conectividade de aplicativos em tempo real, integração conduzida por API e orquestração do MuleSoft Agent Fabric para IA, explore a página de produto oficial da [MuleSoft](https://www.salesforce.com/mulesoft/). Para obter detalhes abrangentes sobre os recursos de gerenciamento de dados, governança e MDM de Gerenciamento de dados mestre, visite o centro de recursos [Informatica](https://www.informatica.com/salesforce.html). Você encontrará especificações detalhadas sobre os recursos de cada plataforma, o que o ajudará a mapear a arquitetura certa para seu ambiente específico.
