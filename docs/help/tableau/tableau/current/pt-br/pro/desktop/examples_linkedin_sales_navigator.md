---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f68f3aa57b0109967c472c8df8caeabf75c344613589844c98f3d897c667a15c
title: Navegador de vendas do LinkedIn (obsoleto)
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/examples_linkedin_sales_navigator.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/examples_linkedin_sales_navigator.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4f662e2c5d7590dcad8ec1d7c198cf6563c70839a427fc9de7ad07f442f197f1
description: Connect Tableau to LinkedIn Sales Navigator and set up the data source (connector retiring).
products:
  - Tableau Desktop
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Navegador de vendas do LinkedIn (obsoleto)

Este tópico descreve como conectar o Tableau a um banco de dados do Navegador de vendas do LinkedIn e configurar a fonte de dados.

> [!WARNING]
> 
> **Aviso:** o conector Navegador de vendas do Linkedin será descontinuado a partir da versão 2026.3 (primavera de 2026). O conector tornou-se obsoleto desde a versão 2023.1. Você pode usar o conector até que ele seja descontinuado. Depois que o conector for descontinuado, ele será removido da interface de usuário do Tableau e todas as fontes de dados que usam o conector não funcionarão mais conforme o esperado.

**Observação:** a Microsoft limitou a API de vendas do LinkedIn, o que restringe nossa capacidade de criar um conector substituto. Para obter mais informações, consulte a documentação da Microsoft.

## Antes de começar

Antes de começar, tenha o endereço de e-mail ou número de telefone e senha da conta do Navegador de vendas do LinkedIn.

Você precisa de um plano Empresarial do navegador de vendas e de permissões de administrador ou geração de relatórios do navegador de vendas. Observe que um usuário de geração de relatórios não ocupa um lugar no contrato do navegador de vendas.

## Fazer a conexão e configurar a fonte de dados

1. Inicie o Tableau e, em Conectar, selecione Navegador de vendas do LinkedIn. Para uma lista completa de conexões de dados, selecione Mais, em Para um servidor. Em seguida, execute estes procedimentos:
    
    1. Selecione Fazer logon para autenticar o LinkedIn no navegador padrão.
    2. Insira o e-mail ou número de telefone e a senha da conta do Navegador de vendas do LinkedIn.
    3. Selecione Fazer logon.
    4. Feche a janela do navegador quando for notificado.
    5. Na caixa de diálogo Conexão do navegador de vendas do LinkedIn, selecione o seguinte:
    
    - Contratos: personalizado ou todos
    - Intervalo de datas: relativo ou fixo
    
    7. Selecione Conectar.
        
        Se o Tableau não conseguir fazer a conexão, verifique se as suas credenciais estão corretas. Se ainda assim não conseguir se conectar, seu computador está enfrentando problemas para acessar o LinkedIn. Entre em contato com o administrador de banco de dados ou de rede.
2. Na página da fonte de dados, faça o seguinte:
    
    1. (Opcional) Selecione o nome da fonte de dados padrão na parte superior da página e, em seguida, insira um nome de fonte de dados exclusivo para uso no Tableau. Por exemplo, use uma convenção de nomeação de fonte de dados que ajude os outros usuários da fonte de dados a deduzir a qual fonte de dados devem se conectar.
    2. Selecione uma conexão padrão ou crie sua própria conexão personalizada.
        
        Em Conexão padrão, você pode escolher em uma lista de seleções predefinidas de tabelas e uniões de colunas que representam cenários e casos de uso comuns. Ou na Tabela, você pode selecionar uma tabela ou procurar uma tabela pelo nome.
    3. Arraste a conexão ou tabela padrão para a tela e selecione a guia da planilha para iniciar a análise.

## Usar aceleradores

Você pode usar um Acelerador para a criação rápida de painéis informativos feitos especificamente para as principais métricas de negócios no Tableau Desktop e no Tableau Cloud. Para obter mais informações, consulte [Use aceleradores para visualizar dados rapidamente](https://help.tableau.com/current/pro/desktop/pt-br/accelerators.htm)

## As seleções do intervalo de datas podem afetar o desempenho

É tentador reunir o máximo de dados possível quando você faz uma análise. O Tableau não sabe quantos dados há em um intervalo de datas específico, até que recupere os dados. Por esse motivo, é necessário primeiro restringir o intervalo de datas e, depois, expandi-lo após avaliar o desempenho.

## Atualizar dados do navegador de vendas do LinkedIn

Depois de clicar na guia de planilha, o Tableau importa os dados criando uma extração. O Tableau Desktop aceita somente extrações do Navegador de vendas do LinkedIn. Observe que a extração inicial pode levar algum tempo.

Para atualizar, selecione Dados> \[nome da fonte de dados\] > Extração> Atualização.