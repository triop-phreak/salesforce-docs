---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07c5aa5fe977b5bc5bb5a74e35d07546aab8b1bfb89db5020dfd717755924d19
title: IBM Informix
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_informix.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_informix.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ecd8dacafd2ab864523b495254d74e382d8bbe7acf35326045f854b9a3e5cf73
description: Connect Tableau to an IBM Informix database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# IBM Informix

Este artigo descreve como conectar o Tableau a um banco de dados do IBM Informix e configurar a fonte de dados.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- O nome do servidor que hospeda o banco de dados ao qual deseja se conectar (nome do host) e o número da porta.
- Nome do banco de dados
- Nome de usuário (ID do usuário) e senha
- Você está se conectando a um servidor SSL?

### Configurações de porta

O número da porta depende do tipo de servidor ao qual a conexão está sendo realizada e se o usuário está se conectando a uma porta criptografada. Em geral, use 50.000 para uma porta não criptografada e 60.000 para uma porta criptografada. Talvez seu servidor esteja configurado para usar uma porta não padrão. Contate seu administrador caso não saiba à qual porta deve se conectar.

### Requisitos do SSL

Este conector permite a conexão com o servidor usando a autenticação de SSL. Caso trabalhe em um ambiente de SSL, é provável que o computador já esteja configurado para suportar o SSL. Se tiver problemas para realizar uma conexão de SSL com o Tableau, certifique-se de que o seguinte software da IBM esteja instalado no computador:

- IBM Data Server Runtime Client v10.5fp3 ou superior
- Biblioteca GSK8 SSL

**Observação:** o IBM Data Server Runtime Client e a Biblioteca GSK8 devem ter os mesmos bits. Por exemplo, ambos devem ser de 32 bits ou 64 bits. Para obter mais informações, consulte [Instalação da Biblioteca GSK8 SSL](https://www.ibm.com/support/knowledgecenter/SSEPGG_11.1.0/com.ibm.db2.luw.admin.sec.doc/doc/t0053518.html) no site da IBM.

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no seu computador, vá para a página [Baixar Driver](https://www.tableau.com/pt-br/support/drivers) para obter instruções.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e em Conectar, selecione Informix. Para uma lista completa de conexões de dados, selecione Mais, em Para um servidor. Em seguida, execute estes procedimentos:
    
    1. Insira o nome do servidor que hospeda o banco de dados (o nome do host), o número da porta e o nome do banco de dados ao qual você deseja se conectar.
    2. Insira seu nome de usuário (ID do usuário) e senha.
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou de banco de dados para obter assistência.
    3. Selecione Fazer logon.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Na lista suspensa Esquema, selecione um esquema ou use a caixa de texto para procurar um pelo nome.
    3. Em Tabela, selecione uma tabela ou use a caixa de texto para procurar uma tabela pelo nome.
    4. Arraste uma tabela para a tela e selecione a guia da planilha para iniciar sua análise.
        
        Use SQL personalizado para se conectar a uma consulta específica em vez de à fonte de dados inteira. Para obter mais informações, consulte [Conectar a uma consulta de SQL personalizado](https://help.tableau.com/current/pro/desktop/pt-br/customsql.htm).

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.