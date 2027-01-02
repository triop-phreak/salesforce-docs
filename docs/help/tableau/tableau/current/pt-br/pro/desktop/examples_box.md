---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d1330b2e3f7fd3e0974b0a8a2928d9183829a4f3764d5a01caf5a0b122996d1
title: Box
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_box.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_box.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a9d0e2f5a423d0c856ce6401ba7b5a71736227ed40d3e300687bbc83020c6e5
description: Connect Tableau to Box data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Box

Este artigo descreve como conectar o Tableau aos dados do Box e como configurar a fonte de dados.

## Antes de começar

Antes de começar, tenha o endereço de e-mail e senha da sua conta Box.

## Fazer a conexão e configurar a fonte de dados

1. Na página inicial, em Conectar, clique em Box. Para uma lista completa de conexões, selecione Mais, em Para um servidor. Na guia aberta pelo Tableau no navegador padrão, faça o seguinte:
    
    1. Insira seu e-mail e senha e clique em Autorizar.
    2. Clique em Permitir acesso ao Box.
    3. Feche a janela do navegador quando for notificado.
    4. Pesquise ou selecione o arquivo para se conectar e, em seguida, clique em Conectar.
        
        **Observação:** esse conector pode não compatível com todos os tipos de arquivo. Os tipos de arquivos compatíveis estão acinzentados.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Clique na guia de planilha para iniciar a análise.

## Usar o Interpretador de dados para limpar seus dados

Se o Tableau detectar que pode ajudar a otimizar sua fonte de dados para análise, você receberá um aviso para usar o Interpretador de dados. O Interpretador de dados pode detectar subtabelas que você pode usar e remover a formatação exclusiva que possa causar problemas posteriormente na sua análise. Para obter mais informações, consulte [Limpar dados do Excel, CSV, PDF e do Planilhas Google com o Interpretador de dados](https://help.tableau.com/current/pro/desktop/pt-br/data_interpreter.htm).

## Adicionar o Tableau à conta do Box

É possível habilitar oficialmente o Tableau como um aplicativo aprovado para sua conta do Box. Para obter informações sobre a ativação desse recurso, consulte [Introdução ao Centro de Aplicativo Box](https://support.box.com/hc/en-us/articles/360043692634-Introducing-Box-App-Center "Link externo") no site do Box.

## Limitações e problemas conhecidos

O conector do Box limita a conexão a um único arquivo Excel, JSON ou baseado em texto.

### Problemas conhecidos

- Se clicar em Permitir acesso ao Box repetidamente durante a fase de autenticação pode resultar em erro.
- Longos nomes de arquivo fazem com que a coluna saia do alinhamento.
- A janela do arquivo não é redimensionada.
- Ao usar a criação na Web ou publicar na Web, não é possível usar várias contas do Box na mesma pasta de trabalho. Você pode ter várias conexões de contas do Box no Desktop.
- No Internet Explorer 11 e no Edge, não é possível acessar um servidor usando uma conexão não segura (http). Use uma conexão segura (https) ou altere para outro navegador.

## Consulte também

- [Configurar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_prepare.htm) – Adicione mais dados a esta fonte de dados ou prepare os dados antes de analisá-los.
- [Criar gráficos e analisar dados](https://help.tableau.com/current/pro/desktop/pt-br/design_and_analyze.htm) – Inicie a análise de dados.