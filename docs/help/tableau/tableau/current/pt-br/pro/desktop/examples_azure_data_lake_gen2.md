---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c9499f6f3a20928f84062f7e8ef4ac20c42f69fdf206abd1fb2830642bc3eb6e
title: Azure Data Lake Storage Gen2
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_azure_data_lake_gen2.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_azure_data_lake_gen2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4738f6db9ef5084278aa86b8c0f647c24c5f5f369f7be58cec0265a7bb634fb4
description: Connect Tableau to Azure Data Lake Storage Gen2 using OAuth and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Azure Data Lake Storage Gen2

Este artigo descreve como conectar o Azure Data Lake Storage Gen2 e configurar a fonte de dados.

## Antes de começar

Antes de começar, revise os itens na lista a seguir.

- Obtenha as credenciais de conta para o Azure Active Directory via OAuth
- Obtenha a URL para o seu ponto de extremidade de armazenamento do Azure
- O Tableau só oferece suporte a OAuth para autenticação. Para permitir a autenticação, você deve colocar na lista de segurança "connectors.tableau.com".

**Observação:** este conector usa apenas o locatário padrão para sua conta do Azure. Para usar os recursos do Azure Data Lake Storage Gen2 com o Tableau, eles devem estar associados ao locatário padrão.

## Recomendação

### Configurar um cliente OAuth personalizado para usar as políticas de TI da sua empresa

Você pode controlar totalmente sua configuração OAuth de acordo com suas próprias políticas de TI com um cliente OAuth personalizado. A opção de usar seu próprio cliente OAuth faz com que você não fique preso aos ciclos de lançamento do Tableau e à agenda de rotação do cliente OAuth do Tableau. Para obter informações sobre como configurar seu próprio cliente OAuth, consulte [Configurar OAuth personalizado para um site.](https://help.tableau.com/current/server/pt-br/config_oauth_azure_ad.htm#custom)

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e, em Conectar, selecione Azure Data Lake Storage Gen2. Para obter uma lista completa de conexões de dados, selecione Mais, em Para um servidor.
2. Na guia aberta pelo Tableau no navegador padrão, faça o seguinte:
    
    1. Faça login no Azure Data Lake Storage Gen2 usando sua conta do Azure. Escolha uma da lista ou selecione Usar outra conta para inserir seu endereço de e-mail ou número de telefone.
    2. Selecione Aceitar para que o Tableau possa acessar os dados do Azure Data Lake Storage Gen2.
    3. Feche a janela do navegador quando for notificado.
3. Na página da fonte de dados, faça o seguinte:
    
    1. Na guia Procurar, digite o ponto de extremidade de armazenamento do Azure para sua conta do Azure.
        
        **Observação:** a conta de armazenamento deve ter "Data Lake Storage Gen2" ativado.
    2. Navegue até o arquivo que deseja usar para selecioná-lo.
    
    Ou
    
    - Na guia URL do arquivo, digite a URL para o arquivo.

### Sobre as contas de armazenamento do Azure

Quando você usa o Tableau com Azure Data Lake Storage Gen2, a conta de armazenamento que você usa deve ser configurada com pelo menos um dos seguintes:

- Leia a permissão explicitamente concedida para os arquivos que deseja acessar (Ler/Executar para pastas)
- Função de leitor ou proprietário de dados do Blob de armazenamento atribuída à conta

Para obter mais informações sobre a configuração de uma conta de armazenamento, consulte [Criar uma conta de armazenamento para usar com Azure Data Lake Storage Gen2](https://docs.microsoft.com/pt-br/azure/storage/blobs/create-data-lake-storage-account) no site da Microsoft.

Uma conta de armazenamento do Azure pode ter vários pontos de extremidade associados a vários serviços. No Tableau, você se conectará ao ponto de extremidade de armazenamento habilitado para "Data Lake Storage Gen2".

Quando a conta de armazenamento estiver configurada, ela deve habilitar essas opções CORS para o serviço Blob visando permitir o acesso adequado do Tableau:

Origens permitidas definidas como "\*" Métodos permitidos definidos como "GET, OPTIONS"

Cabeçalhos permitidos definidos para "\*"

Uma conta de armazenamento do Azure pode ter vários pontos de extremidade associados a vários serviços. No Tableau, você se conectará ao ponto de extremidade de armazenamento habilitado para "Data Lake Storage Gen2".

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.