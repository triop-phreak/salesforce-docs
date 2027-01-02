---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6de0118eec4dd9c683b74136d7245f84a9e6773662afaa5cc597a65ee51a70b2
title: Criar exibições de dados para acessibilidade
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/accessibility_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/accessibility_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80a5978c6caffc4e5cd72f5cf3cd325eeb8a17328b218fc1d7668da87523c424
description: Requirements and features for building WCAG 2.2 AA and Section 508 accessible data views in Tableau.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Criar exibições de dados para acessibilidade

Você pode usar o Tableau para criar painéis compatíveis com as diretrizes de acessibilidade de conteúdo da Web (WCAG 2.2 AA). Isso será útil se você quiser tornar seus painéis acessíveis ao maior número de pessoas possível ou se seu trabalho estiver sujeito aos requisitos da [Seção 508 dos EUA](https://www.section508.gov/) ou a outras leis e regulamentos relacionados à acessibilidade. Isso inclui a criação de exibições acessíveis a usuários que usam leitores de tela, teclados em braille, navegação somente via teclado e assim por diante.

## Controles da exibição que suportam a acessibilidade

Você pode usar o Tableau Desktop para criar uma exibição acessível que inclua elementos alinhados com as diretrizes de acessibilidade de conteúdo da Web (WCAG 2.2 AA) e, em seguida, publicar e incorporar essa exibição em uma página da Web alinhada de maneira semelhante às WCAG 2.2 AA.

O exemplo a seguir mostra uma exibição com um gráfico de dispersão e inclui os diversos elementos que melhoram a acessibilidade. Para obter mais detalhes, consulte [Práticas recomendadas para criar exibições acessíveis](https://help.tableau.com/current/pro/desktop/pt-br/accessibility_best_practice.htm) e [Criar exibições para acessibilidade](https://help.tableau.com/current/pro/desktop/pt-br/accessibility_create_view.htm).

![Gráfico de dispersão com legendas de elementos acessíveis numerados de 1 a 8](/tableau/current/pt-br/pro/desktop/pt-br/Img/accessibility_callout1.png)  
Título (1), filtros de valores únicos e múltiplos (2), legendas categóricas (3), legendas (4), guias (5), texto alternativo para visualizações (6), paleta Color Blind (7), janela Exibir dados ( 8).  

**Observação:** A paleta de cores para daltônicos pode ajudar a selecionar cores que podem ser reconhecidas pelos usuários com deficiência visual. Ao atribuir cores a diferentes valores de dimensão, verifique se elas fornecem contraste suficiente e não estão muito próximas no espectro claro-escuro.

## Suporte adicional para exibições acessíveis

Além dos controles mostrados na ilustração, o Tableau também suporta os seguintes recursos para ajudar a criar exibições acessíveis:

- Navegação via teclado
- Contexto programático para tecnologias assistenciais (com funções ARIA)
- Um texto equivalente para gráficos e visualizações
- Conformidade com padrões de contraste
- Autenticação ao fazer logon no Tableau Server para exibições inseridas
- Texto alternativo para visualizações (Tableau Cloud versão 23.2 e posterior)

**Observação:** se você usar uma fonte de dados que exija autenticação, poderá incorporar as credenciais da fonte de dados ao publicar para evitar que a página de autenticação seja exibida e torná-la mais acessível. Para obter informações sobre como inserir credenciais da fonte de dados, consulte [Definir credenciais para o acesso aos dados publicados](https://help.tableau.com/current/pro/desktop/pt-br/publishing_sharing_authentication.htm), "Definir o tipo de autenticação", seção Senha inserida.

## Recursos adicionais

Os recursos externos a seguir podem ajudar você a projetar suas exibições para acessibilidade.

- [Diretrizes de acessibilidade de conteúdo da Web](https://www.w3.org/WAI/standards-guidelines/wcag/glance/) (WCAG 2.2 AA)
- [Dicas e ferramentas sobre contrastes de cores](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/)
- [Analisador de contraste de cor](https://www.paciellogroup.com/resources/contrastanalyser/)

**Isenção de responsabilidade:** Ainda que façamos todos os esforços para assegurar que os links para sites externos sejam precisos, estejam atualizados e sejam relevantes, a Tableau não pode se responsabilizar pela precisão ou atualização das páginas mantidas por provedores externos. Entre em contato com o site externo para obter respostas para perguntas relacionadas ao conteúdo dele.

Para obter informações, diretrizes e exemplos sobre como criar exibições acessíveis, consulte tópicos a seguir nesta seção.

## Outros artigos nesta seção