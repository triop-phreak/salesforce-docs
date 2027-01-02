---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c19461c4379a1368bc8e70c27a140db1c17571d8f837d00ad3db54cda53ef2c
title: "Etapa 3: habilitar a IA generativa"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/tableau-next/tableau_next_setup_guide_enable_gen_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/pt-br/tableau_next_setup_guide_enable_gen_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a7651d34046524c1626f265135d783187c8534eaf1a42cb2018b541c7be2f62
description: "Step 3 of Tableau Next setup: enable generative AI and Einstein Trust Layer."
products:
  - Tableau Next
---
[Pular para o conteúdo principal](#main-content)

# Etapa 3: habilitar a IA generativa

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

**Quem faz essa etapa?** Administrador do Salesforce

**Sobre esta etapa:** embora não seja necessário, muitos recursos do Tableau Next integrais usam a IA. Essa etapa deverá ser realizada se você planejar usar o agente de análise, o Data Pro, o Concierge, a modelagem assistida por IA ou se planejar capturar feedback e dados de auditoria.

**Observação:** esta etapa é opcional, mas altamente recomendada para a funcionalidade completa do Tableau Next.

## Configurar a IA generativa do Einstein

**Por quê:** ative o Einstein para usar recursos da IA generativa no Salesforce.

Como fazer

1. Em Configuração, na caixa Busca rápida, digite Configuração do Einstein e selecione Configuração do Einstein.
2. Ative Ativar o Einstein.

**Observação:** se você não conseguir encontrar a configuração do Einstein, certifique-se de que sua organização atenda aos pré-requisitos para quaisquer recursos da IA generativa que você planeja usar. Para obter mais suporte, entre em contato com seu executivo de contas (AE) do Salesforce.

Saiba mais: [IA generativa do Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_enable.htm)

## Configurar a camada de confiança do Einstein

**Por quê:** a camada de confiança do Einstein reforça a privacidade e a segurança para recursos de IA.

Como fazer

1. Em Configuração, na caixa Busca rápida, digite `Einstein` e selecione Camada de confiança do Einstein. A página de configuração da camada de confiança inclui duas guias, uma para mascaramento de dados do LLM e outra para proteção e segurança de conteúdo.
2. O mascaramento de dados é habilitado por padrão. Na guia Mascaramento de dados, habilite o mascaramento de dados, se estiver desativado, para permitir que a camada de confiança do Einstein detecte e mascare dados confidenciais. Para entender as diferentes opções disponíveis de mascaramento de dados, revise o conteúdo na parte superior da página. Entidades ou categorias individuais podem ser ativadas ou desativadas. Pode levar alguns minutos para que as alterações entrem em vigor. O mascaramento de dados está desabilitado para agentes.

## Ativar a coleta e o armazenamento de dados da IA generativa do Einstein

**Por quê:** necessário para salvar dados de feedback e auditoria.

Como fazer

1. Em Configuração, na caixa Busca rápida, digite `Einstein Audit` e selecione Configuração de auditoria, análise e monitoramento do Einstein.
2. Na página Auditoria do Einstein, análise e configuração de monitoramento, ative Auditoria e feedback.
3. Selecione um [espaço de dados](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm) de destino para armazenar os dados de auditoria e feedback.
4. Se você estiver usando uma conexão complementar do Data Cloud One para conectar suas organizações ao Data Cloud, verá apenas os espaços de dados compartilhados com sua organização complementar.
5. Verifique se os [relatórios e painéis pré-criados estão instalados e disponíveis](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm). Pode levar alguns minutos para que a instalação seja concluída.
6. Se quiser proteger o acesso a dados coletados que sejam confidenciais, consulte [Implementar permissões de governança de dados para objetos de auditoria e feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_governance.htm&type=5).

Você pode desativar a coleta e o armazenamento de dados a qualquer momento. Quando você desativa a coleta e o armazenamento de dados, o fluxo de dados que coleta os dados é pausado.

Para obter mais informações sobre a IA generativa do Einstein, consulte [Ativar a coleta e o armazenamento de dados da IA generativa do Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm).

## Ativar o Agentforce

**Por quê:** para começar a criar, personalizar, testar e lançar agentes de IA.

Como fazer

1. Em Configuração, na caixa Busca rápida, digite Agent e selecione Agentforce Agents. Se você não vir Agents na configuração, verifique se a IA generativa do Einstein está habilitada para sua organização.

1. Para habilitar o Agentforce, ative o Agentforce.

## Concluído!

Parabéns! Você já deixou tudo pronto para começar a configurar recursos de IA no Tableau Next.

_Continue com a_ [Etapa 4: ativar recurso de IA do Tableau Next](https://help.tableau.com/current/tableau-next/pt-br/tableau_next_setup_guide_enable_tua_ai.htm)

## Recursos

- [Habilitar a IA generativa do Einstein para o Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_ai.htm&type=5)
- [Configurar a IA generativa do Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5)
- [Configurar a camada de confiança do Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_setup.htm&type=5)
- [Configurar auditoria e feedback da IA generativa do Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5)
- [Ativar o Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5)