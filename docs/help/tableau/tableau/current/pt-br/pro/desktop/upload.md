---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 290d80aada7a5eda2dc7c825af88b8b2b46191abf19d7ad3af68e0d7d283af59
title: Carregar pastas de trabalho para um site do Tableau
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/upload.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/upload.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79a45fd30a31578451d676360d3eb28c9c66787d8fc0dfb0e37473f5a5fb29a3
description: Upload workbooks directly to a Tableau Cloud or Tableau Server site.
---
[Pular para o conteúdo principal](#main-content)

# Carregar pastas de trabalho para um site do Tableau

A maioria das pastas de trabalho encontradas em um site do Tableau Cloud ou do Tableau Server são criadas e publicadas na Web usando o Tableau Desktop ou são criadas diretamente na Web. Quando o desktop não estiver disponível, você pode carregar as pastas de trabalho e as pastas de trabalho em pacote do Tableau diretamente no site do Tableau Cloud ou do Tableau Server se tiver uma função de site Creator (Criador) e Explorer (Explorador) (pode publicar).

## Carregar uma nova pasta de trabalho para um site do Tableau

Para carregar uma pasta de trabalho:  

1. Faça logon em um site no Tableau Cloud ou no Tableau Server.
2. Na página Início ou Explorar, selecione Novo > Carregamento de pasta de trabalho.
    
    ![Um menu com opções para criar um novo projeto, uma pasta de trabalho ou um fluxo, ou para fazer upload de uma pasta de trabalho existente.](/tableau/current/pt-br/pro/desktop/pt-br/Img/uploadworkbook.png)
3. Na caixa de diálogo aberta, faça o seguinte:
    
    - Selecione Escolha um arquivo para selecionar um arquivo .twb ou .twbx do computador
    - Arraste e solte um arquivo na área de carregamento da caixa de diálogo.
    
    Os arquivos devem ser de 50 MB ou menores para serem carregados.
    
    ![Uma caixa de diálogo para fazer upload de uma pasta de trabalho.](/tableau/current/pt-br/pro/desktop/pt-br/Img/uploadworkbook_dialog.png)
4. No campo Nome, digite um nome para a pasta de trabalho. Por padrão, a pasta de trabalho manterá o nome do arquivo.
5. Escolha um projeto no qual a pasta de trabalho será publicada ou deixe como está para publicar a pasta de trabalho no projeto Padrão.
    
    **Observação**: você verá um aviso se o projeto já contiver uma pasta de trabalho com o mesmo nome. Substitua uma pasta de trabalho existente ou atualizar o campo Nome para outra coisa.
6. Como opção, adicione uma descrição à pasta de trabalho ou selecione Mostrar planilhas como guias para fornecer navegação baseada em guias.
    
    A forma como as guias são configuradas também afeta as permissões. Quando uma pasta de trabalho mostra planilhas como guias, as regras de permissão a nível de pasta de trabalho são aplicadas às planilhas. Quando as planilhas não são mostradas como guias, todas as alterações feitas nas permissões da pasta de trabalho não se aplicam às planilhas individuais (também conhecidas como exibições). As permissões a nível de exibição devem ser definidas de forma independente. Para obter mais informações, consulte a guia [Definir permissões de conteúdo](https://help.tableau.com/current/server/pt-br/permissions.htm#set-permissions) no tópico [Permissões](https://help.tableau.com/current/server/pt-br/permissions.htm).
7. Selecione Carregar.

Se a pasta de trabalho estiver substituindo uma pasta de trabalho existente, confirme se gostaria de substituir ou selecione Cancelar para renomear.

9. Quando a pasta de trabalho é enviada com sucesso, você é direcionado para a primeira planilha da pasta de trabalho.

**Observação**: o carregamento publica todas as planilhas da pasta de trabalho. Para limitar a publicação a planilhas específicas, use o Tableau Desktop para carregar.

## Permissões e conexões de fonte de dados

Para carregar uma pasta de trabalho, você deve ter permissão para publicar no site e no projeto.

Se a pasta de trabalho usar uma fonte de dados incorporada que exija senha, você poderá incorporar credenciais depois de publicar a pasta de trabalho.

Para editar a conexão de fonte de dados após o carregamento e a publicação de uma pasta de trabalho:

- Abra a pasta de trabalho para edição, selecione a guia Fonte de dados e selecione Editar conexão.
- Na guia Fontes de dados, selecione o menu Ações (...) e selecione Editar conexões.