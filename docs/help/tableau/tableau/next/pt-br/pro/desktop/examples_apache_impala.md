---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7aab0c275da9098962541590f00d1cd53557cd014e3629547d835143884a7c07
title: Apache Impala
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/pro/desktop/examples_apache_impala.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/pt-br/examples_apache_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 445d6946fdd47b96f821f9093c14d64adc4ab83a8a2a4b6ca246f464e8ca5e0c
description: Connect Tableau to open-source Apache Impala and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Apache Impala

Este artigo descreve como conectar o Tableau ao Apache Impala de código aberto e configurar a fonte de dados.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- O nome do servidor que hospeda o banco de dados ao qual deseja se conectar e o número da porta
- Autenticação:
    
    - Nenhum
    - LDAP
    - Integrado (Kerberos)
- O nome de usuário e a senha dependendo do método de autenticação escolhido
- Modo de transporte
- Banco de dados
- Versão do protocolo Thrift
- Você está se conectando a um servidor SSL?

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e, em Conectar, selecione Apache Impala. Para obter uma lista completa de conexões de dados, selecione Mais, em Para um servidor. Em seguida, execute estes procedimentos:
    
    1. Insira o nome do **Servidor** e a **Porta**.
    2. Selecione um método de **Autenticação** e insira um nome de usuário e uma senha, se solicitado.
    3. Selecione um **Modo de transporte**
    4. (Opcional) Insira um **banco de dados** para conexão.
    5. Defina **Usar SSL** como **True** se SSL for necessário.
    6. (Opcional) Especifique o Certificado do servidor SSL em formato PEM completo ou forneça um caminho de arquivo local para o certificado. Se não for especificado, qualquer certificado confiável pela máquina será aceito.
    7. Selecione uma **Versão do protocolo** Thrift.
    8. Selecione **Fazer logon**.
        
        **Observação**: se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se você ainda não conseguir se conectar, entre em contato com seu banco de dados ou administrador de rede.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo.
    2. Na lista suspensa Banco de dados, selecione um banco de dados.
    3. Em Tabela, selecione uma tabela ou use o campo de pesquisa para procurar uma tabela pelo nome.
    4. Arraste uma tabela para a tela e selecione a guia da planilha para iniciar sua análise.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/v0.0/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/v0.0/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.