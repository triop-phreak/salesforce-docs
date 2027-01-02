---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ac831acec3a06aee03fbc532276d6421ebfbadb43ec54424f7e1ef321ce65254
title: Configurar conexões com extensões do Analytics
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/config_r_tabpy.md
canonical_url: https://help.tableau.com/current/online/pt-br/config_r_tabpy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 749ae64301aba8053599f134ecb55c1e55a766942edfaa1d422df297cbe41b85
description: Configure analytics extension connections for R, Python, and Einstein Discovery in Tableau Cloud.
---
[Pular para o conteúdo principal](#main-content)

# Configurar conexões com extensões do Analytics

As extensões de análise permitem estender os cálculos dinâmicos do Tableau em uma pasta de trabalho com linguagens como R e Python, com Einstein Discovery, e com outras ferramentas e plataformas. Esses pontos finais de configuração permitem configurar extensões de análise em seu site no Tableau Cloud. Para obter mais informações, consulte [API de extensões do Analytics](https://tableau.github.io/analytics-extensions-api/).

Para obter mais informações sobre cenários de usuário e configurar as conexões de análise no Tableau Desktop para a criação na Web, consulte [Passar expressões com extensões de análise](https://help.tableau.com/current/pro/desktop/pt-br/r_connection_manage.htm), na _Ajuda do Tableau Desktop e da Criação na Web_.

**Observação:** a partir de junho de 2021, você pode criar várias conexões de extensões de análise para um site, incluindo várias conexões para o mesmo tipo de extensão (atualmente, há o limite de uma única extensão de análise do Einstein Discovery para cada site). Para obter detalhes, consulte [Notas de versão do Tableau Cloud](https://help.tableau.com/current/online/pt-br/whatsnew_online.htm#2021-2-multiple-analytics-ext-per-TOLsite).

Este tópico descreve como configurar os sites no Tableau Cloud com extensões do Analytics.

## Requisitos e configuração de segurança

Para aumentar a segurança, o Tableau Cloud precisa de um canal criptografado e acesso autenticado aos serviços externos usados para extensões do Analytics.

### Certificado

O servidor que executa o serviço externo para extensões de análise deve ser configurado com um certificado TLS/SSL válido de uma autoridade de certificado de terceiros (CA) confiável. O Tableau Cloud não estabelecerá uma conexão com servidores externos configurados com um certificado autoassinado, um certificado de um PKI privado ou um certificado que não é confiável por um CA de terceiros estabelecido.

### Configuração do firewall de lista de permissões

Muitas organizações implantam um firewall que requer exceções de lista de permissões para hosts conhecidos fora da rede. Neste cenário, você precisará especificar dois endereços IP do Tableau Cloud como exceções. Os endereços IP on-line do Tableau Cloud usados para conexões com servidores de extensões do Analytics são `44.224.205.196` e `44.230.200.109`.

## Configurar definições com a extensão de análise

1. Entre no Tableau Cloud como um administrador de site.
2. Clique em Configurações.
3. Na página Configurações, clique na guia Extensões e faça rolagem até Extensões de análise.
4. Selecione Ativar extensões de análise para site.
5. Clique em Criar nova conexão.
6. Na caixa de diálogo Nova conexão, clique no tipo de conexão que deseja adicionar e insira as configurações do seu serviço de análise:
    
    ![A caixa de diálogo Nova conexão é exibida com quatro opções para seleções de tipo de conexão: TabPy, Einstein Discovery, RServe e Analytics Extensions API.](/tableau/current/pt-br/online/pt-br/Img/analytics-extension-site-cx-type.png)
7. As opções que você precisa configurar dependem do tipo de conexão que escolher:
    
    - Para conexões do Einstein Discovery, clique em Ativar.
    - Para conexões de API de extensões do Analytics, Rserve e TabPy, digite as seguintes informações:
        - Nome de conexão: especifique o tipo de servidor ao qual você está se conectando. O RSERVE é compatível com conexões a R usando o pacote Rserve. Tabpy é compatível com conexões com Python usando o TabPy , ou para outras extensões do Analytics.
        - Exigir SSL: selecione esta opção para criptografar a conexão com o serviço de análise. Se você especificar uma URL `HTTPS` no campo Nome do host, então deverá selecionar essa opção.
        - Nome do host: especifique o nome ou a URL do computador em que o serviço de análise está sendo executado. Este campo diferencia maiúsculas de minúsculas.
        - Portas: especifique a porta para o serviço.
        - Entre com um nome de usuário e uma senha: selecione esta opção para especificar o nome de usuário e a senha usados para autenticar no serviço de análise.
    
    **Importante:** a partir da versão 2026.3.0, as novas conexões Rserve usam HTTP por padrão em vez de TCP.Ainda é possível configurar conexões Rserve via TCP e, embora atualmente não haja uma data de descontinuação para conexões TCP, elas _serão_ descontinuadas com o tempo.
    
    Após a descontinuação, todas as conexões com o Rserve exigirão HTTP.Recomendamos migrar suas conexões Rserve TCP existentes para HTTP antes da descontinuação.Se fizer isso agora, não precisará fazer alterações adicionais quando o Rserve TCP estiver totalmente descontinuado.Para obter detalhes sobre como alternar uma conexão Rserve existente de TCP para HTTP, consulte
8. Clique em Salvar.

### Editar ou excluir uma conexão de extensão de análise

Para editar ou excluir uma configuração, navegue até Extensões de análise na guia Extensões do seu site.

![Ícones Editar e Excluir destacados nas opções de Extensões de análise.](/tableau/current/pt-br/online/pt-br/Img/analytics-extension-edit-delete.png)

Clique no ícone Editar ou Excluir e siga as instruções para alterar a configuração.

## Erros de script

O Tableau não pode verificar se as pastas de trabalho que usam uma extensão do Analytics serão renderizadas corretamente no Tableau Cloud. Pode haver cenários em que uma biblioteca estatística necessária esteja disponível no computador de um usuário, mas não na instância da extensão do Analytics que o Tableau Cloud está usando.

Um aviso será exibido quando você publicar uma pasta de trabalho se ela tiver exibições que usam uma extensão de análise.

Essa planilha contém scripts de serviço externo, que não podem ser visualizados na plataforma de destino até que o administrador configure uma conexão de serviço externo.

## Outros artigos nesta seção