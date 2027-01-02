---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c85246a3fd6d108d79ae34ab764209f9636a751de261be528d5636445315cd2e
title: Qubole Presto (obsoleto)
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_qubole.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_qubole.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a5372920f8c36e07c54c165e450799d62d484597987246f908cd47c5e4baca05
description: Connect Tableau to Qubole Presto and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Qubole Presto (obsoleto)

Este artigo descreve como conectar o Tableau ao Qubole Presto e como configurar a fonte de dados.

**Importante:** a partir da versão 2026.2, o conector Qubole Presto está obsoleto e será descontinuado em uma versão futura.Você pode usar o conector até que ele seja descontinuado.Depois que o conector for descontinuado, ele será removido da interface de usuário do Tableau e todas as fontes de dados que usam o conector não funcionarão mais conforme o esperado.Normalmente, um conector obsoleto será descontinuado 1–2 versões depois de ser obsoleto.

## Antes de começar

Antes de começar, colete estas informações de conexão:

- End Point - a URL do endpoint com base na região em que você possui a conta do Qubole
- O nome do catálogo ('hive' é o padrão)
- Rótulo do cluster
- Senha (token de API)
- (Opcional) Instrução de SQL Inicial para execução sempre que o Tableau se conecta

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e, em Conectar, selecione Qubole Presto.Para uma lista completa de conexões de dados, selecione Mais, em Para um servidor.Em seguida, execute estes procedimentos:
    
    1. Digite o endpoint.
        
        **Observação:** o usuário avançado pode usar propriedades adicionais no campo **Endpoint**; por exemplo: `https:/api.qubole.com; LogLevel=6;LogPath=C:\\Users\\User\\Desktop`  
        Para obter mais informações, consulte a seção "Propriedades Adicionais (Opcionais)" do tópico [Configuração da cadeia de caracteres de conexão do JDBC](https://docs.qubole.com/en/latest/connectivity-options/use-qubole-drivers/JDBC-driver/additional-properties.html) no site do Qubole.
    2. Insira o nome do Catálogo.
    3. Insira o Rótulo do Cluster.
    4. Insira a Senha, que é uma API token.
    5. (Opcional) Selecione SQL inicial para especificar um comando SQL a ser executado no início de cada conexão quando você abre a pasta de trabalho, atualiza uma extração, faz logon no Tableau Server ou publica no Tableau Server. Para obter mais informações, consulte [Executar o SQL inicial](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_initialsql.htm).
    6. Selecione Fazer logon.
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou de banco de dados para obter assistência.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Em Esquema, selecione um esquema ou use a caixa de texto para procurar um esquema pelo nome.
    3. Em Tabela, selecione uma tabela ou use a caixa de texto para procurar uma tabela pelo nome.
    4. Arraste a tabela para a tela e selecione a guia da planilha para iniciar a análise.
        
        Use SQL personalizado para se conectar a uma consulta específica em vez de à fonte de dados inteira. Para obter mais informações, consulte [Conectar a uma consulta de SQL personalizado](https://help.tableau.com/current/pro/desktop/pt-br/customsql.htm).

## Fazer logon em um Mac

Se você usa o Tableau Desktop em um Mac, quando inserir o nome de servidor com o qual se conectar, use um nome de domínio totalmente qualificado, como mydb.test.ourdomain.lan, em vez de um nome de domínio relativo, como mydb ou mydb.test.

Como alternativa, é possível adicionar o domínio à lista de Domínios de Pesquisa no computador Mac para que, quando você se conectar, seja necessário fornecer apenas um nome de servidor. Para atualizar a lista de Domínios de Pesquisa, vá para Preferências do Sistema > Rede > Avançado e depois abra a guia DNS.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.