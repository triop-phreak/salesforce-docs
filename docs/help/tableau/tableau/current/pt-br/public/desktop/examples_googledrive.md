---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c1a6c3a2c66c07166a43e1475e75b8a91ca632ebf944df574e1c37e76c7b8c0
title: Google Drive
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/examples_googledrive.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/examples_googledrive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f279c84e24d328c41f4a489189a64af38c876eb59702d5133a9b6dd98e766640
description: Connect Tableau to Google Drive and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Google Drive

Este artigo descreve como conectar o Tableau aos dados do Google Drive e como configurar a fonte de dados.

**Observação:**o Google Drive oferece suporte a arquivos compartilhados a partir de 2023.1.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- Endereço de e-mail e senha do Google

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e em Conectar, selecione Planilhas Drive. Para obter uma lista completa de conexões de dados, selecione Mais em A um servidor. Na guia aberta pelo Tableau no navegador padrão, faça o seguinte:
    
    1. Faça logon no Google Drive usando seu e-mail ou telefone e selecione Próximo para inserir a senha. Se várias contas forem listadas, selecione a conta que contém os dados do Google Drive que deseja acessar e insira a senha se ainda não tiver conectado.
    
    ![Tela de logon do Google Drive.](/tableau/current/pt-br/public/desktop/pt-br/Img/example_googlesheets_signin.png)
    
    3. Selecione Permitir para que o Tableau Desktop possa acessar seus dados no Google Drive.
    4. Feche a janela do navegador quando for notificado.
    5. Selecione um arquivo na lista ou use a caixa de texto para pesquisar um arquivo por nome ou URL e, em seguida, selecione **Conectar**. Você também pode selecionar um arquivo na guia Compartilhado comigo ou Unidades compartilhadas."
        
        ![Conecte dados do Google Drive ao Tableau.](/tableau/current/pt-br/public/desktop/pt-br/Img/connect_to_google_drive.png)
        
        **Observação:** esse conector pode não compatível com todos os tipos de arquivo. Os tipos de arquivos compatíveis estão acinzentados.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude outros usuários dos dados a deduzir a qual fonte de dados devem se conectar.
    2. Se o seu arquivo do Google Drive tiver uma tabela, clique na guia de planilha para começar a análise.

## Sobre arquivos .ttde e .hhyper

Você observará arquivos .ttde ou .hhyper ao navegar pelo diretório do computador. Ao criar uma fonte de dados do Tableau que se conecta aos seus dados, o Tableau cria um arquivo .ttde ou.hhyper. Esse arquivo, também conhecido como uma extração sombra, é usado para ajudar a melhorar a velocidade dos carregamentos de fontes de dados no Tableau Desktop. Embora uma extração clandestina contenha dados subjacentes e outras informações semelhantes à extração do Tableau padrão, ela é salva em um formato diferente e não pode ser usada para recuperar seus dados.

**Observação**: os arquivos .tde não são mais compatíveis com versões do Tableau posteriores a 2024.2. Todas as extrações estão agora no formato .hyper.

## Solução de problemas do Google Drive

**Observação:** o recurso de senha inserir está desativado para o Google Drive. No lugar, você pode usar <username> inserido.

### Limite de dados no Google Drive

O Google Drive é compatível com um número limitado de células (dentre as milhões) de planilhas criadas no Google Sheets. Para obter mais informações, consulte [Arquivos que você pode armazenar no Google Drive](https://support.google.com/drive/answer/37603) na Ajuda do Google Drive.

### Conexão a várias contas

Ao usar a criação na Web ou publicar na Web, não é possível usar várias contas do Google Drive, mesmo ao usar conexões diferentes. Você pode ter várias conexões de contas do Google Drive no Desktop.

### Criação na Web com o Internet Explorer 11 e o Edge

No Internet Explorer 11 e no Edge, não é possível acessar um servidor usando uma conexão não segura (http). Use uma conexão segura (https) ou altere para outro navegador.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/public/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/public/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.