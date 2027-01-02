---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f375d40e6ec04e45abea3e99322ba6bb95206a358f9bbee9dbd7288cd274f35
title: Configurar conexões com extensões do Analytics
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/config_r_tabpy.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/config_r_tabpy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1e0abce454617427dbdfb8bdf5a99bb1891eed931f04d6912891c54149b6d65
description: Configure analytics extension connections for R, Python, and Einstein Discovery in Tableau Cloud.
---
[Pular para o conteúdo principal](#main-content)

# Configurar conexões com extensões do Analytics

O Tableau é compatível com um conjunto de funções que os usuários podem usar para transmitir expressões a extensões do Analytics para integração com R, Python e Einstein Discovery.

**Observação**: você pode usar scripts R e Python para realizar operações de limpeza complexas em seus fluxos do Tableau Prep, mas a configuração e a funcionalidade com suporte podem ser diferentes. Para obter informações, consulte [Usar scripts R e Python em seu fluxo](https://help.tableau.com/current/prep/pt-br/prep_scripts.htm) na ajuda do Tableau Prep.

Este tópico descreve como configurar os sites no Tableau Server com extensões do Analytics.

Como o Tableau Server fornece um mecanismo de autenticação, pode ser mais seguro expor a funcionalidade de extensões do Analytics para usuários no Tableau Server do que no Tableau Desktop.

Para obter mais informações sobre cenários de usuário e configurar o Tableau Desktop ou Tableau Cloud, consulte [Transmitir expressões para extensões do Analytics](https://help.tableau.com/current/pro/desktop/pt-br/r_connection_manage.htm), na _Ajuda do Tableau Desktop e da Criação na Web_.

As etapas de configuração neste artigo são específicas para pastas de trabalho. Para obter informações sobre como você pode usar scripts R e Python para incorporar dados de modelagem preditiva em seu fluxo, consulte [Usar scripts R e Python em seu fluxo](https://help.tableau.com/current/prep/pt-br/prep_scripts.htm) na _Ajuda do Tableau Prep_ .

## SSL do servidor

Para configurar o SSL para extensões de análise, instale um certificado válido no computador que executa o Tableau Server. O certificado deve ser confiável pelo computador que executa o Tableau Server. O campo Assunto ou uma das entradas SAN deve corresponder exatamente ao URI da configuração do serviço de extensões de análise.

## Ativar extensões de análise

Antes de configurar extensões, você deve ativar extensões de análise em todo o servidor.

1. [Fazer logon na área de administração do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/sign_in_server_admin.htm).
    - Se você tiver apenas um único site (padrão) no servidor, clique em Configurações e vá até a Etapa 2.
    - Se você tiver vários sites em seu servidor:
        1. Em Todos os sites, clique em Gerenciar todos os sites .
        2. Clique na guia Extensões.
2. Role até Extensões de análise, selecione Ativar extensões de análise e clique em Salvar.
    
    ![Opções de Extensões de análise mostradas com a caixa de seleção Ativar extensões de análise marcada.](/tableau/current/pt-br/server-linux/pt-br/Img/analytics-extension-server.png)

## Configurar definições com a extensão de análise

1. [Fazer logon na área de administração do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/sign_in_server_admin.htm).
2. Na página Configurações, clique na guia Extensões e faça rolagem até Extensões de análise. (Em implantações de vários sites do Tableau Server, navegue até o site onde deseja configurar extensões de análise e clique em Configurações\>Extensões.)
3. **Somente implantações em vários sites**: você deve ativar extensões de análise em cada site. Em Extensões de análise, selecione Ativar extensões de análise para site.
4. Em Extensões de análise, clique em Criar nova conexão.
5. Na caixa de diálogo Nova conexão, clique no tipo de conexão que deseja adicionar e insira as configurações do seu serviço de análise:
    
    ![A caixa de diálogo Nova conexão é exibida com quatro opções para seleções de tipo de conexão: TabPy, Einstein Discovery, RServe e Analytics Extensions API.](/tableau/current/pt-br/server-linux/pt-br/Img/analytics-extension-site-cx-type.png)
6. As opções que você precisa configurar dependem do tipo de conexão que escolher:
    
    - Para conexões do Einstein Discovery, clique em Ativar.
    - Para conexões de API de extensões do Analytics, Rserve e TabPy, digite as seguintes informações:
        - Nome de conexão (obrigatório): especifique o tipo de servidor ao qual você está se conectando. O RSERVE é compatível com conexões a R usando o pacote Rserve. Tabpy é compatível com conexões com Python usando o TabPy , ou para outras extensões do Analytics.
        - Exigir SSL (recomendado): selecione esta opção para criptografar a conexão com o serviço de análise. Se você especificar uma URL `HTTPS` no campo Nome do host, então deverá selecionar essa opção.
        - Nome do host (obrigatório): especifique o nome ou a URL do computador em que o serviço de análise está sendo executado. Este campo diferencia maiúsculas de minúsculas.
        - Portas (obrigatório): especifique a porta para o serviço.
        - Entre com um nome de usuário e uma senha (recomendado): selecione esta opção para especificar o nome de usuário e a senha usados para autenticar no serviço de análise.
    
    **Importante:** a partir da versão 2026.3.0, as novas conexões Rserve usam HTTP por padrão em vez de TCP.Ainda é possível configurar conexões Rserve via TCP e, embora atualmente não haja uma data de descontinuação para conexões TCP, elas _serão_ descontinuadas com o tempo.
    
    Após a descontinuação, todas as conexões com o Rserve exigirão HTTP.Recomendamos migrar suas conexões Rserve TCP existentes para HTTP antes da descontinuação.Se fizer isso agora, não precisará fazer alterações adicionais quando o Rserve TCP estiver totalmente descontinuado.Para obter detalhes sobre como alternar uma conexão Rserve existente de TCP para HTTP, consulte
7. Clique em Criar.

### Editar ou excluir uma conexão de extensão de análise

Para editar ou excluir uma configuração, navegue até Extensões de análise na guia Extensões do seu site.

![Ícones Editar e Excluir destacados nas opções de Extensões de análise.](/tableau/current/pt-br/server-linux/pt-br/Img/analytics-extension-edit-delete.png)

Clique no ícone Editar ou Excluir e siga as instruções para alterar a configuração.

## Requisito do cliente: cadeia de certificados intermediários para serviço externo do Rserve

Você deve instalar uma sequência de certificados completa nos computadores Tableau Desktop (Windows e Mac) que estão se conectando a uma conexão externa do Rserve por meio do Tableau Server. Esse requisito se deve à forma como Rserve gerencia o handshake em conexões seguras.

Importar um certificado raiz no Tableau Desktop não é suficiente; toda a cadeia de certificados deve ser importada para o computador cliente.

## Erros de script

O Tableau não pode verificar se as pastas de trabalho que usam uma extensão do Analytics serão renderizadas corretamente no Tableau Server. Pode haver cenários em que uma biblioteca estatística necessária esteja disponível no computador de um usuário, mas não na instância da extensão do Analytics que o Tableau Server está usando.

Um aviso será exibido quando você publicar uma pasta de trabalho se ela tiver exibições que usam uma extensão de análise.

Essa planilha contém scripts de serviço externo, que não podem ser visualizados na plataforma de destino até que o administrador configure uma conexão de serviço externo.

## Determinar o uso de extensões de análise

A partir da versão 2021.2, as configurações de extensões de análsie são mapeadas no nível da pasta de trabalho. Isso permite que os administradores usem exibições personalizadas para consultar o Repositório do Tableau e determinar quais pastas de trabalho estão usando quais extensões e com que frequência elas são usadas.

Para fazer isso, você precisa unir as colunas da tabela de conexões da pasta de trabalho às tabelas que mostram o uso da pasta de trabalho. Para obter detalhes sobre como criar e usar exibições administrativas personalizadas, consulte [Coletar dados com o repositório do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/perf_collect_server_repo.htm) e [Criar exibições administrativas personalizadas](https://help.tableau.com/current/server-linux/pt-br/adminview_postgres.htm) .

## Outros artigos nesta seção