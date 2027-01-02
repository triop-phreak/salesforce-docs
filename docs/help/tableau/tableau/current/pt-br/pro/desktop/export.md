---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1febc4def2bc062c59b4e7393b771bcc77089119dad17a7c8e7cc87145db5cb
title: Baixar exibições e pastas de trabalho
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/export.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c89feafadfbab9e4516be3d22e4f7b986dcf15e9e56dc31d740dda6e764b8f05
description: Download views and workbooks as an image, PDF, CSV, PowerPoint, and other formats on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Baixar exibições e pastas de trabalho

**Observação:** para vincular-se a exibições em outros formatos em vez de baixá-las, consulte [Link para um PNG, PDF ou CSV de uma exibição](https://help.tableau.com/current/pro/desktop/pt-br/link_view.htm).Ou, se você estiver usando o Tableau Desktop, consulte, [Exportar exibições](https://help.tableau.com/current/pro/desktop/pt-br/save_export_image.htm) e [Exportar dados](https://help.tableau.com/current/pro/desktop/pt-br/save_export_data.htm).

1. Na parte superior de uma exibição no Tableau Cloud ou no Tableau Server, clique em Baixar.Ou clique no botão de download ![Ícone de download, representado por um retângulo com uma seta voltada para baixo.](/tableau/current/pt-br/pro/desktop/pt-br/Img/download_icon.png) sempre que aparecer na página.
    
    ![Ícone de download com opção para escolher um formato para baixar.](/tableau/current/pt-br/pro/desktop/pt-br/Img/export1_92.png)
2. Selecione um formato de download:
    
    **Observação:** os formatos de download disponíveis dependem das permissões concedidas pelos proprietário do conteúdo no Tableau e administradores de site.
    
    ![Menu de contexto de download com opção para baixar o PowerPoint destacada.](/tableau/current/pt-br/pro/desktop/pt-br/Img/export_pp_online2.png)
    
    - **Imagem**: baixa uma imagem da exibição no formato .png.Quaisquer filtros, parâmetros ou seleções atualmente aplicados no Tableau são refletidos na imagem baixada.Para ver exibições que incluem extensões ou objetos Pulse, consulte [Exportar exibições com extensões e objetos Pulse](#Exportin).
    - **Dados**: abre uma nova guia na janela do navegador e exibe os dados em resumo e em detalhes da exibição.Você pode baixar os dados como um arquivo de valores separados por vírgulas (.csv).
        
        Ao baixar de um painel, primeiro clique na planilha específica com os dados que deseja.
    - **Tabela de referência cruzada**: abre uma janela de diálogo para selecionar opções de download.Se estiver visualizando um painel, selecione uma planilha do painel para download.Em Selecionar formato, selecione .csv ou .xlsx do Microsoft Excel.
        
        Para painéis, todas as planilhas serão listadas, incluindo planilhas ocultas.
        
        Quaisquer filtros, parâmetros ou seleções atualmente aplicados no Tableau são refletidos na tabela de referência cruzada baixada.
    - **PDF**: abre uma janela de diálogo para selecionar opções de download.Em **Incluir**, selecione a parte da pasta de trabalho que deseja baixar.Selecione esta exibição, planilhas específicas de uma pasta de trabalho ou painel de trabalho ou selecione todas.Selecione a escala para controlar a aparência da imagem no PDF.Selecione o tamanho e a orientação do papel.
        
        Se você baixar um painel em PDF, os objetos da página da Web não serão incluídos.
    - **PowerPoint**: baixa planilhas selecionadas como imagens em slides individuais em uma apresentação do PowerPoint.Em exibições sem guias, selecione apenas o conteúdo visível no momento.No entanto, as planilhas ocultas visíveis em um painel podem ser selecionadas se você escolher Planilhas específicas desta pasta de trabalho.Se você selecionar uma planilha de história, todos os pontos da história serão exportados como slides separados.
        
        Quaisquer filtros, parâmetros ou seleções atualmente aplicados no Tableau são refletidos na apresentação exportada.O arquivo do PowerPoint gerado inclui uma apresentação de título com o nome da pasta de trabalho e a o data em que o arquivo foi gerado.O título é um hiperlink que abre a pasta de trabalho no Tableau Cloud ou no Tableau Server.
    - **Pasta de trabalho do Tableau**: baixa uma pasta de trabalho que pode ser aberta com o Tableau Desktop.(Como uma alternativa, você pode selecionar Servidor > Abrir pasta de trabalho no Tableau Desktop.)
        
        Há a opção de baixar a pasta de trabalho para diferentes versões do Tableau ou manter a pasta de trabalho em sua versão recente.Por exemplo, se a pasta de trabalho precisar ser aberta no Tableau Desktop2022.2, selecione Tableau 2022.2.Para obter informações sobre a compatibilidade de versão, consulte [Tornar as pastas de trabalho compatíveis com versões antigas](https://help.tableau.com/current/pro/desktop/pt-br/publish_version_compatibility.htm).
        
        Ao baixar pastas de trabalho e exibições, o conteúdo do arquivo .twb ou .twbx é armazenado em texto simples.Todos os dados, incluindo valores de filtro que podem fornecer pistas semânticas para os dados, poderão ser lidos por qualquer pessoa que abrir o arquivo.

## Exportar exibições com extensões e objetos Pulse

A partir do Tableau versão 2026.1, as exportações de imagens no Tableau Cloud são compatível com extensões de visualização, extensões de painel e objetos de painel Pulse para downloads de imagens, assinaturas e exportações da REST API.As exportações de PDF e PowerPoint não são compatíveis com esses objetos e podem aparecer em branco.

### O que é exportado

- **Tableau Cloud:** apenas as extensões confiáveis do Tableau e os objetos do Pulse são incluídos nas exportações.As extensões habilitadas por rede não são renderizadas.
- **Tableau Server:** as exportações incluem conteúdo acessível por meio do Web Content Snapshot Service de acordo com as políticas de rede da sua organização, incluindo extensões habilitadas por rede, objetos de página da Web e objetos de imagem da Web.Objetos do Pulse não são aceitos.
- Tableau Desktop: as exportações de imagens são compatíveis com extensões de painel, mas não com extensões de visualização.

### Estado de renderização e criação

- As exportações refletem o estado publicado ou uma exibição personalizada salva.As seleções manuais ou os destaques temporários não são retidos.
- Na criação na Web, é necessário salvar a pasta de trabalho antes que esses objetos apareçam em um download.

### Exportações aprimoradas de imagens para o Tableau Server

A partir do Tableau versão 2026.3.1, o Tableau Server inclui o Web Content Snapshot Service para exportações de imagens de exibições que contêm conteúdo renderizado na Web, tanto no Windows quanto no Linux.

- **Como funciona:** quando uma exibição contém conteúdo renderizado na Web que a exportação herdada não consegue capturar, o serviço carrega a exibição com um cliente do servidor e gera uma imagem de instantâneo (PNG).
- **Limites de rede:** no Tableau Server, o serviço segue as políticas de rede e as configurações de firewall da sua organização.
- **Controles do TSM:** uma instância é executada por padrão.É possível escalonar em vários nós ou desabilitar o serviço para usar apenas exportações herdadas.

**Observação:** baixar quantidades extremamente grande de dados pode afetar o desempenho do servidor e falhar.Verifique a saída ao executar trabalhos de exportação em massa ou gerar exportações de exibições complexas.