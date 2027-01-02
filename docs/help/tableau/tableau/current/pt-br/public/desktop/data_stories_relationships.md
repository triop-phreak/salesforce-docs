---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 63d48c75aaf0b3cd9e376c45b45460b8dff048db7d3bf6004a10a65bb42ddff3
title: "Definir as configurações da história com dados do Tableau: relacionamentos"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/data_stories_relationships.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/data_stories_relationships.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29c1548e602046f4224767b2078f8b26170812e1278196347a97729eb12f0a79
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Definir as configurações da história com dados do Tableau: relacionamentos

**Mudanças importantes para Histórias de dados do Tableau**

As Histórias de dados do Tableau serão descontinuadas em Tableau Desktop, Tableau Cloud e Tableau Server em janeiro de 2025 (2025.1). Com os avanços nas tecnologias de linguagem natural, estamos desenvolvendo uma interface aprimorada que tornará mais fácil fazer perguntas sobre seus dados e ficar por dentro das mudanças. Para obter mais informações, veja [Como o Tableau Pulse com tecnologia Tableau AI está reimaginando a experiência de dados](https://www.tableau.com/pt-br/blog/tableau-pulse-and-tableau-ai)

A configuração Relacionamentos permite atribuir relações entre medidas em História com dados do Tableau que têm várias medidas. Para configurar Relacionamentos, sua história deve ter uma dimensão e várias medidas. Para obter mais informações, consulte [Criar relacionamentos de medidas personalizadas em suas Histórias com dados do Tableau](https://help.tableau.com/current/public/desktop/pt-br/data_stories_relationship_story.htm).

Há dois tipos de relacionamentos:

- Real versus benchmark
- Período atual/mais recente versus período anterior

Use Real versus Benchmark quando quiser saber se seu desempenho está acima ou abaixo de seus benchmarks de desempenho, por exemplo, ao gerar relatórios de cotas. Esse tipo de relacionamento também é útil para identificar pontos de dados que exigem análise adicional porque estão significativamente acima ou abaixo do seu benchmark. Para usar Real versus Benchmark, as medidas que você está comparando devem ter o mesmo tipo de valor.

Use Períoso atual/mais recente versus anterior quando quiser ver se seus principais indicadores de desempenho (KPIs) estão aumentando, diminuindo ou permanecendo consistentes ao longo do tempo. Para usar o Período atual/mais recente versus anterior, você deve usar um tipo de história discreto. Para obter mais informações, consulte [Escolha o tipo de história certa para sua história com dados do Tableau Desktop](https://help.tableau.com/current/public/desktop/pt-br/data_stories_story_types.htm).

Além disso, você pode usar as relações Real versus Benchmark e Período atual/mais recente versus anterior simultaneamente. As medidas em sua visualização que não fazem parte dos relacionamentos configurados são descritas em parágrafos separados.

## Criar relacionamento real versus benchmark para histórias contínuas ou discretas

Use o relacionamento Real versus benchmark quando uma medida for uma referência para outras medidas. Por exemplo, você pode comparar as vendas reais com uma meta de vendas, para que sua história escreva informações sobre se você superou ou não sua meta. Quando você usa esse tipo de relacionamento, a história remove o conteúdo desnecessário e se concentra no que é mais importante – comparar uma métrica com seu benchmark associado.

1. [Adicionar Histórias com dados do Tableau a um painel](https://help.tableau.com/current/public/desktop/pt-br/data_stories_create.htm).
2. No seu painel, clique no ícone Configurações no canto superior esquerdo do objeto Histórias com dados.
3. Na caixa de diálogo Histórias com dados, clique na guia Campos.
4. Marque a caixa para Real versus Benchmark.
5. Primeiro, selecione a medida que é o benchmark.
6. Em seguida, selecione a medida que você deseja comparar com a referência.
7. Clique em Salvar.

## Criar relacionamento de período atual/mais recente versus anterior

Use a relação Período atual/mais recente versus anterior para comparar o desempenho de duas medidas em um período. Por exemplo, você pode comparar dois produtos para ver qual produto gerou mais receita no último ano.

1. [Adicionar Histórias com dados do Tableau a um painel](https://help.tableau.com/current/public/desktop/pt-br/data_stories_create.htm).
2. No seu painel, clique no ícone Configurações no canto superior esquerdo do objeto Histórias com dados.
3. Na caixa de diálogo Histórias com dados, clique na guia Campos.
4. Marque a caixa para Período atual/mais recente versus anterior.
5. Primeiro selecione a medida para o período anterior.
6. Em seguida, selecione a medida para o período atual.
7. Insira o rótulo do período que você está medindo, por exemplo, ano.
8. Escolha o número de períodos a medir.
9. Clique em Salvar.