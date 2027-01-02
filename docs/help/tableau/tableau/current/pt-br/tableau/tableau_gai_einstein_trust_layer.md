---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce9fdca0b06ce769fb3b67afa1d013e9f344bf8c0dee02543c46d89204ed6891
title: IA no Tableau e a camada de confiança do Einstein
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/tableau/tableau_gai_einstein_trust_layer.md
canonical_url: https://help.tableau.com/current/tableau/pt-br/tableau_gai_einstein_trust_layer.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5195d7fdf43267033c1fe4e7b99a060c2de49ad8bd6b9946b99a2973bb14db99
description: Details the six Einstein Trust Layer security controls protecting customer data in Tableau Cloud AI features.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# IA no Tableau e a camada de confiança do Einstein

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

Confiar os segredos da sua empresa e os dados dos seus clientes à IA generativa e, ao mesmo tempo, equilibrar os benefícios da IA generativa ainda é um desafio hoje. A Camada de confiança do Einstein é uma arquitetura de IA segura, integrada à plataforma Salesforce. É um conjunto de acordos, tecnologia de segurança e controles de dados e privacidade usados para manter sua empresa segura enquanto você explora soluções generativas de IA.

A IA no Tableau foi desenvolvida com base na Camada de confiança do Einstein e herda todos os seus recursos de segurança, governança e confiança.

<table style="width: auto;" class="table--stripes"><colgroup><col style="width: 158px;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/current/tableau/pt-br/Img/trust_layer_zero_data_retention_GAI.png" alt="Retenção zero de dados"></p></td><td><p><b>Política de retenção zero de dados</b></p><p>Seus dados não são retidos por LLMs de terceiros. Fazemos parceria com Open AI e Azure Open AI para aplicar a política de retenção zero de dados.</p><ul><li><p>Nenhum dado é usado para treinamento de modelo LLM ou melhorias de produto.</p></li><li><p>Nenhum dado é retido fora do Tableau.</p></li><li><p>Nenhum ser humano olha os dados enviados ao LLM.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/pt-br/Img/trust_layer_secure_data_retrieval_GAI.png" alt="Recuperação segura de dados"></td><td><p><b>Aterramento dinâmico com recuperação segura de dados</b></p><ul><li><p>As informações relevantes dos dados do Tableau são mescladas com a solicitação para fornecer contexto.</p></li><li><p>Recuperação segura de dados do Tableau para fundamentar o prompt com base nas permissões do usuário que executa o prompt.</p></li><li><p>A recuperação segura de dados preserva todos os controles padrão baseados em funções do Tableau para permissões de usuário e segurança em nível de campo ao mesclar dados básicos de sua fonte de dados do Tableau.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/pt-br/Img/trust_layer_prompt_defense_GAI.png" alt="Defesa imediata"></td><td><p><b>Defesa imediata</b></p><ul><li><p>As políticas do sistema ajudam a limitar as alucinações e a diminuir a probabilidade de resultados não intencionais ou prejudiciais por parte do LLM.</p></li><li><p>O LLM não realiza cálculos para gerar uma resposta analítica.</p></li><li><p>As políticas do sistema podem variar de acordo com diferentes recursos de IA generativa e casos de uso.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/pt-br/Img/trust_layer_data_masking_GAI.png" alt="Mascaramento de dados"></td><td><p><b>Mascaramento de dados baseado em padrões</b></p><ul><li><p>Os dados confidenciais podem ser detectados e mascarados antes de enviar o prompt ao LLM.</p></li><li><p>O mascaramento de dados oferece suporte a diversas regiões e idiomas.</p></li></ul><p>Para obter mais informações sobre mascaramento de dados, consulte <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_lang_region.htm&amp;type=5" target="_blank">Suporte de idiomas da região do Einstein Trust Layer Region</a> e <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_mask_select.htm&amp;type=5" target="_blank">Selecionar os dados a serem mascarados</a> na ajuda do Salesforce.</p></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/pt-br/Img/trust_layer_toxicity_GAI.png" alt="Pontuação de toxicidade"></td><td><p><b>Pontuação de toxicidade</b></p><ul><li><p>A Camada de confiança do Einstein avalia o conteúdo quanto à toxicidade.</p></li><li><p>As pontuações de toxicidade são registradas e armazenadas no Data Cloud como parte da trilha de auditoria.</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/pt-br/Img/trust_layer_auditing_GAI.png" alt="Auditoria"></td><td><b>Auditoria</b><p>Disponível apenas com o Tableau</p><ul><li><p>Prompts, respostas e sinais de confiança são registrados e armazenados no Data Cloud.</p></li><li><p>O feedback pode ser usado para melhorar os modelos de prompt.</p></li><li><p>Fornece relatórios e painéis pré-construídos para análise.</p></li></ul><p>Para obter mais informações sobre Trilha de Auditoria, consulte <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback.htm&amp;type=5" target="_blank">Dados de auditoria e feedback do Einstein</a> na ajuda do Salesforce.</p></td></tr></tbody></table>