---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 287748a2c95888ab921422697cc30ea24edf32a3bbac611d3d6d3e4cf6d8f736
title: Oracle Eloqua
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_eloqua.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_eloqua.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f5d8ddedc40e8e26ea9cc6156e4ab88f74f5d2ff86180e8c563c46b534c286c5
description: Connect Tableau to Oracle Eloqua and set up the data source.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Oracle Eloqua

Este tópico descreve como conectar o Tableau ao Oracle Eloqua e como configurar a fonte de dados.

**Observação:** este conector substitui o conector Eloqua obsoleto documentado abaixo em [Eloqua (obsoleto)](#Eloqua_\(deprecated\)).

## Antes de começar

Antes de começar, colete estas informações de conexão:

- Você deve ser um membro dos grupos de segurança do Eloqua:
    
    - Usuários avançados - Marketing
    - Usuários de API
- Nome da empresa
- Nome de usuário
- Senha

### Driver necessário

Este conector exige um driver para se comunicar com o banco de dados. Se o driver não estiver instalado no computador, o Tableau exibirá uma mensagem na caixa de diálogo de conexão com um link para a página [Download do driver](https://www.tableau.com/pt-br/support/drivers), na qual é possível encontrar links para o driver e instruções de instalação.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e em Conectar, selecione Oracle Eloqua. Para obter uma lista completa de conexões de dados, selecione Mais em Para um servidor. Em seguida, execute estes procedimentos:
    1. Insira Usuário, Senha e Empresa.
    2. Selecione o **Esquema**.
    3. Selecione Fazer logon.
        
        **Observação**: se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou do Eloqua.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Na lista suspensa **Banco de dados**, selecione um banco de dados.
    3. Em Tabela, selecione uma tabela ou use o campo de pesquisa para procurar uma tabela pelo nome.
    4. Arraste a tabela para a tela e selecione a guia da planilha para iniciar a análise.

Eloqua (obsoleto)

> [!WARNING]
> 
> **Aviso:** o conector Oracle Eloqua está obsoleto desde a versão 2023.1. Você pode usar o conector até que ele seja descontinuado. Depois que o conector for descontinuado, ele será removido da interface de usuário do Tableau e todas as fontes de dados que usam o conector não funcionarão mais conforme o esperado. O conector obsoleto será descontinuado 1-2 versões após o conector de substituição ser disponibilizado.

**Importante:** este tópico descreve um conector obsoleto que será descontinuado em uma próxima versão. Depois que esse conector obsoleto for descontinuado, esta documentação será removida.

## Antes de começar

Antes de começar, colete e confirme esta informação para conexão:

- Você deve ser um membro dos grupos de segurança do Eloqua:
    
    - Usuários avançados - Marketing
    - Usuários de API
- Nome da empresa
- Nome de usuário
- Senha

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e em Conectar, selecione Oracle Eloqua. Para obter uma lista completa de conexões de dados, selecione Mais em Para um servidor. Em seguida, execute estes procedimentos:
    1. Insira o Nome da empresa, o Nome de usuário e a Senha e, em seguida, selecione Fazer logon.
    2. Selecione Tipo de filtro: Intervalo de datas relativas ou Intervalo de datas fixas e, em seguida, selecione ou especifique o intervalo.
    3. Selecione Conectar.
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para localizar o servidor. Entre em contato com o administrador de rede ou do Eloqua.
        
        Após a verificação das credenciais. o conector do Eloqua solicitará a autenticação apenas quando necessário. A opção Sair iniciará novamente o processo de autenticação.
        
        ![Uma janela com opções para conexão com o Oracle Eloqua.](/tableau/current/pt-br/pro/desktop/pt-br/Img/example_eloqua_2.png)
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Em Tabela, selecione uma tabela e arraste-a até a parte superior da tela.
    3. Selecione a guia de planilha para iniciar a sua análise.
        
        Depois de selecionar a guia de planilha, o Tableau importa os dados criando uma extração. Observe que o Tableau Desktop só é compatível com extrações do Eloqua. Você pode atualizar os dados atualizando a extração. Para obter mais informações, consulte [Extrair seus dados](https://help.tableau.com/current/pro/desktop/pt-br/extracting_data.htm).
        
        A criação das extrações pode demorar algum tempo, dependendo da quantidade de dados incluída.

## Usar aceleradores

Você pode usar um Acelerador para a criação rápida de painéis informativos feitos especificamente para as principais métricas de negócios no Tableau Desktop e no Tableau Cloud. Para obter mais informações, consulte [Use aceleradores para visualizar dados rapidamente](https://help.tableau.com/current/pro/desktop/pt-br/accelerators.htm)

As seleções do intervalo de datas podem afetar o desempenho

É tentador coletar a maior quantidade de dados possível durante uma análise, no entanto, a recuperação de registros do Eloqua pode ser demorada. O Tableau não sabe quantos dados há em um intervalo de datas específico, até que recupere os dados. Por esse motivo, é necessário primeiro restringir o intervalo de datas e, depois, expandi-lo após avaliar o desempenho. Você pode modificar o intervalo de datas na página Fonte de dados. Em Conexões, selecione a seta suspensa da conexão e selecione Editar conexão.

Para fornecer uma ideia geral de quanto tempo pode levar a recuperação de dados do Eloqua, os testes foram conduzidos usando uma conexão de alta velocidade. Esta tabela mostra quanto tempo demorou a recuperação de um determinado número de registros em um ambiente de teste. O conector recupera 1.000 registros por solicitação.

<table style="width: 100%;border-left-style: solid;border-left-width: 1px;border-right-style: solid;border-right-width: 1px;border-top-style: solid;border-top-width: 1px;border-bottom-style: solid;border-bottom-width: 1px;border-collapse: separate;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><th class="TableStyle-Basic-Border-BodyE-Column1-Body1">Número de registros</th><th class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tempo para a recuperação</p></th></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>50.662 registros</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>3 minutos 17 segundos</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>95.214 linhas</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>6 minutos 14 segundos</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>194.679 linhas</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>12 minutos 55 segundos</p></td></tr></tbody></table>

Limites do Eloqua

### Limites de campo

Algumas tabelas do Eloqua podem ser personalizadas com mais de 250 campos. O Tableau atualmente recupera os primeiros 250 campos e ignora o restante. Ao selecionar uma tabela de Eventos, Objetos personalizados, Contratos ou Contas, se houver mais campos do que o Tableau pode recuperar, ele exibirá um aviso.

### Limites de solicitação diária de tabela

Cada tabela solicitada pelo Tableau tem um limite de solicitação diária do Eloqua de 2.000. Quando o limite é ultrapassado, as operações do Eloqua podem obter por desabilitar o Tableau sendo que, nesse caso, entrarão em contato com os proprietários da conta. Você pode monitorar o seu uso diário no Eloqua com o Centro de Operações de Marketing do Eloqua.

### Atualização incremental

Para todos os rótulos de atividade (com exceção de "Atividades - todos"), agora é possível implementar atualizações incrementais. Para obter mais informações, consulte [Atualizar extrações](https://help.tableau.com/current/pro/desktop/pt-br/extracting_refresh.htm).

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.