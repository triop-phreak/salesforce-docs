---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 84a97ad9578b76ced60e2ca7127a29905874e56a9d008360cd4600682580eb42
title: Microsoft Fabric
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_ms_fabric.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_ms_fabric.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 52176951de98b6e9c3de07dacb2e61e1b632bd301413c926ab8afc30b5047521
description: Connect Tableau to Microsoft Fabric using the Azure SQL Database connector or Power BI.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Microsoft Fabric

Este artigo descreve como conectar o Tableau ao Microsoft Fabric.

## Conectar usando um endpoint SQL do MSFT Fabric Warehouse ou Lakehouse (recomendado)

O Tableau pode se conectar nativamente ao endpoint SQL do Microsoft Fabric Warehouse ou Lakehouse usando o conector [Banco de dados SQL do Azure](https://help.tableau.com/current/pro/desktop/pt-br/examples_azure_sql_database.htm) do Tableau. Essa é a configuração recomendada, pois fornece a experiência do usuário mais confiável e eficiente.

**Observação:** para obter informações sobre como se conectar a modelos semânticos do Power BI, consulte [Fazer a conexão do Power BI](#make_cx_powerBI) abaixo.

### Antes de começar

Antes de se conectar ao Microsoft Fabric, verifique se você:

- Uma conta válida do Entra ID com permissões para configurar a autenticação do usuário. Para obter mais informações, consulte [Configurar o Azure AD para OAuth e autenticação moderna](https://help.tableau.com/current/server/pt-br/config_oauth_azure_ad.htm) na Ajuda do Tableau Server.
    
    - **Observação:** a autenticação SQL [não é compatível](https://learn.microsoft.com/pt-br/fabric/data-warehouse/connectivity#considerations-and-limitations) com endpoints SQL do Microsoft Fabric.
- Tem uma capacidade do Microsoft Fabric com as [permissões necessárias](https://learn.microsoft.com/pt-br/fabric/data-warehouse/share-warehouse-manage-permissions#manage-permissions) para acessar o espaço de trabalho do Fabric e compartilhar os conjuntos de dados relevantes.
- Tem um espaço de trabalho do Microsoft Fabric com um endpoint SQL do Lakehouse ou Warehouse.
- Tem [concedido acesso](https://learn.microsoft.com/pt-br/fabric/data-warehouse/share-warehouse-manage-permissions) ao endpoint SQL.
- Instalou o [driver do Banco de Dados SQL do Azure](https://www.tableau.com/pt-br/support/drivers "link para a página de download do driver") do Tableau e leu a documentação do [Banco de dados SQL do Azure](https://help.tableau.com/current/pro/desktop/pt-br/examples_azure_sql_database.htm).

### Criar a conexão do Microsoft Fabric

1. Inicie o Tableau e, em **Conectar**, selecione **Banco de dados SQL do Azure**.
2. Na guia Geral da caixa de diálogo de conexão, digite o seguinte:
    1. Servidor: copie a [cadeia de conexão SQL](https://learn.microsoft.com/pt-br/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) do endpoint SQL do Fabric.
    2. **Banco de dados (opcional)**: nome do warehouse do Fabric.
    3. Escolha seu método de autenticação:  
        Para obter mais informações, consulte [Método de autenticação](https://help.tableau.com/current/pro/desktop/pt-br/examples_azure_sql_database.htm#azure-auth-method).
    4. Clique em Fazer logon

O Tableau exibirá as tabelas disponíveis. Você pode começar sua análise da mesma forma que faria com qualquer conexão baseada em SQL.

## Fazer a conexão do Power BI

Você também pode conectar o Tableau a um modelo semântico do Power BI usando o conector existente [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/pt-br/examples_msas.htm) do Tableau. No entanto, esse conector não é recomendado para situações de produção e não é compatível com o Tableau.

**Observação:** os modelos semânticos do Power BI, anteriormente conhecidos como conjuntos de dados do Power BI, são criados em modelos tabulares SQL Server Analysis Services (SSAS) e expõem a conectividade por meio de um endpoint XMLA. Devido à natureza proprietária do SSAS Tabular e à incompatibilidade do protocolo XMLA com o SQL, há limitações e não recomendamos essa abordagem.

### Antes de começar

Antes de se conectar aos modelos semânticos do Fabric, certifique-se de ter:

- Uma conta válida do Entra ID com permissões para configurar a autenticação do usuário. Para obter mais informações, consulte [Configurar o Azure AD para OAuth e autenticação moderna](https://help.tableau.com/current/server/pt-br/config_oauth_azure_ad.htm) na Ajuda do Tableau Server.
- Uma conta válida do Entra ID com permissões para configurar a autenticação do usuário. Para obter mais informações, consulte [Configurar o Azure AD para OAuth](https://learn.microsoft.com/pt-br/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) na Ajuda do Tableau Server.
- Uma licença do Microsoft Power BI Pro com conteúdo publicado em uma capacidade do Microsoft Fabric.
- Configurado o [endpoint XMLA](https://learn.microsoft.com/pt-br/power-bi/enterprise/service-premium-connect-tools#enable-xmla-read-write) no espaço de trabalho do Fabric.
- Baixado o driver necessário. Consulte [aqui](https://learn.microsoft.com/pt-br/analysis-services/client-libraries?view=asallproducts-allversions) para obter a biblioteca de cliente da Microsoft; para obter detalhes sobre a configuração do conector, consulte [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/pt-br/examples_msas.htm).

### Para se conectar ao Power BI:

1. Copie a URL na cadeia de conexão do endpoint XMLA do espaço de trabalho do Fabric.
2. Abra o Tableau Desktop.
3. No painel Conectar, selecione o conector **Microsoft Analysis Services**.
4. Insira o seguinte:
    
    1. Servidor: copie a [cadeia de conexão SQL](https://learn.microsoft.com/pt-br/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) do endpoint SQL do Fabric.
    2. Autenticação: selecione seu método de autenticação.  
        **Observação:** o Tableau aceita apenas Windows Auth e nome de usuário/senha.
5. Selecione seu banco de dados (conjunto de dados) e cubos.
    
    **Observação:** você pode encontrar problemas de resolução de esquema e várias limitações de funcionalidade. Isso se deve a lacunas de compatibilidade entre o Tableau e o mecanismo de modelo semântico do Power BI. Consulte [Fontes de dados de cubo](https://help.tableau.com/current/pro/desktop/pt-br/cubes.htm) para obter mais informações.

## Informações relacionadas

- [Banco de dados SQL do Azure](https://help.tableau.com/current/pro/desktop/pt-br/examples_azure_sql_database.htm)
- [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/pt-br/examples_msas.htm)
- [Conectividade de warehouse no MSFT Fabric](https://learn.microsoft.com/pt-br/fabric/data-warehouse/connectivity) (Microsoft)
- [Endpoint XMLA no Power BI](https://learn.microsoft.com/pt-br/power-bi/connect-data/service-xmla-endpoint-connect-ssms) (Microsoft)

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.