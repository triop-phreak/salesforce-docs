---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 583be00116014055045a2eb7b5199ce91fd312af8543c2f5579d6d8e4a8746a4
title: Configurar módulo de autenticação com Independent Gateway
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/server_tsig_configure_auth_mod.md
canonical_url: https://help.tableau.com/current/server/pt-br/server_tsig_configure_auth_mod.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e24e57ecec216af2316049ec97f4696f49c167dd56c9aff1f096ea271e5e53df
description: Configure a custom authentication module with Independent Gateway.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Configurar módulo de autenticação com Independent Gateway

Uma prática de segurança comum é permitir que apenas solicitações autenticadas passem pelo firewall interno dos servidores DMZ. O Independent Gateway oferece suporte aos métodos tradicionais de autenticação do Tableau Server, mas também inclui propriedades de configuração que permitem integrar um módulo carregável httpd do Apache para autenticação personalizada.

Por exemplo, ao configurar o SAML no Tableau Server e um módulo de autenticação personalizado, você pode exigir que todos os usuários se autentiquem com seu IdP no Independent Gateway. Somente os usuários autenticados poderão acessar o Tableau Server, que, por sua vez, poderá autenticar e autorizar o acesso do usuário.

Para obter uma explicação mais detalhada desse esquema de autenticação, consulte [Pré-autenticação com um módulo AuthN](https://help.tableau.com/current/guides/enterprise-deployment/pt-br/edg_part5.htm#preauthentication-with-an-authn-module) no Guia de implantação corporativa.

Para configurar o módulo de autenticação, você deve seguir as seguintes etapas:  

1. Gerar o arquivo de configuração do módulo de autenticação. Quando a configuração estiver concluída, cada módulo e suas diretivas de configuração serão tratados como opções de Include, tornando os arquivos incluídos logicamente parte da configuração geral do httpd.
2. Copie os arquivos de configuração para cada computador executando o Independent Gateway. Todos os arquivos devem ser copiados para os mesmos locais em cada computador do Independent Gateway. Cada arquivo é mapeado para uma propriedade de configuração gerenciada pelo Tableau Server.
3. Defina as propriedades de configuração com o comando `tsm configuration set` no Tableau Server.

Não edite o arquivo de configuração httpd (httpd.conf) no Independent Gateway, pois o Independent Gateway inclui lógica para atualizar a configuração httpd com base nas alterações feitas com comandos do TSM no Tableau Server.

## Exemplo de configuração do módulo de autenticação

Para obter um exemplo de configuração do módulo de autenticação de ponta a ponta, consulte [Exemplo de configuração de autenticação: SAML com IdP externo](https://help.tableau.com/current/guides/enterprise-deployment/pt-br/edg_part5.htm#example-authentication-configuration-saml-with-external-idp) no Guia de implantação corporativa. O exemplo descreve como instalar e configurar o SAML com o módulo de autenticação Okta IdP e Mellon para uma implantação do Tableau Server em Linux em execução na AWS. Embora o exemplo descreva o processo para Linux, o exemplo de configuração também é útil para o Tableau Server no Windows.

## Propriedades de configuração

A tabela a seguir descreve os vários arquivos de configuração aos quais você pode fazer referência. Cada arquivo é mapeado para uma propriedade de configuração definida no Tableau Server. Use barras no caminho, mesmo no Windows (convenção httpd do Apache.) Você só precisa definir as propriedades necessárias para formular sua configuração de autenticação personalizada. Ignore quaisquer propriedades de configuração que não sejam necessárias.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 40%;"><col style="width: 60%;"></colgroup><tbody><tr><th>Propriedade de configuração</th><th>Descrição</th></tr><tr><td>gateway.tsig.authn_module_block</td><td>Aparece no final do conjunto de módulos httpd do Apache carregados normalmente. A intenção é que o arquivo inclua uma ou mais diretivas <code> LoadModule</code>. Os próprios módulos devem ser identificados com caminhos completos.</td></tr><tr><td>gateway.tsig.authn_global_block</td><td>Aparece depois de todas as referências de <code>LoadModule</code> e antes da maioria das outras diretivas httpd do Apache. A intenção é fornecer um local para quaisquer diretivas de configuração necessárias ao módulo personalizado.</td></tr><tr><td>gateway.tsig.authn_globalbottom_block</td><td>Aparece na parte inferior do arquivo de configuração, novamente no nível global. A intenção é fornecer um local para quaisquer diretivas de configuração necessárias ao módulo personalizado que devem vir especificamente após várias outras diretivas. (É improvável que você precise disso.)</td></tr><tr><td>gateway.tsig.authn_location_block</td><td>Aparece dentro de um bloco <code>&lt;Location "/"&gt;</code>, cobrindo todos os caminhos de URL.</td></tr><tr><td>gateway.tsig.authn_directory_block</td><td>Isso aparece dentro de um bloco <code>&lt;Directory "/"&gt;</code>, cobrindo todos os caminhos para arquivos servidos pelo Independent Gateway. (É improvável que você precise disso. A maioria dos arquivos atendidos pelo Independent Gateway são ativos estáticos não sensíveis, como imagens e arquivos JavaScript.)</td></tr><tr><td>gateway.tsig.authn_virtualhost_block</td><td><p>Aparece dentro de um ou dois blocos <code>&lt;VirtualHost&gt; </code>: um para TLS (se habilitado) e um para não TLS. Se configurado, o mesmo arquivo é incluído em ambos os locais. Se você precisar distinguir os dois casos, poderá usar a variável de ambiente HTTPS HTTPS padrão do Apache.</p></td></tr></tbody></table>

## O bloco `<Location "/tsighk">`

Além do bloco `<Location "/">` esperado para tráfego de solicitação normal, há também um bloco `<Location "/tsighk">` usado para atender solicitações internas de manutenção de Independent Gateway (HK). Essas solicitações de HK têm seus próprios protetores de autenticação e não funcionarão com soluções de SSO personalizadas típicas.

Você pode precisar excluir explicitamente seu módulo personalizado da tentativa de autenticação para o caminho de URL HK.

Para determinar se você precisa excluir o módulo, primeiro configure o módulo. Em seguida, procure solicitações de HK no log de acesso do Independent Gateway. Você deve ver pelo menos uma verificação de status uma ou duas vezes por minuto. Se essas solicitações estiverem recebendo um código de resposta 200, provavelmente tudo está OK. Por outro lado, se essas solicitações receberem um código de resposta 3xx (redirecionando para seu provedor de autenticação personalizado), você precisará fazer algo a respeito.

As possíveis soluções alternativas incluem:

- O bloco `<Location "/tsighk">` contém a diretiva `AuthType None`, e isso pode ser suficiente.
- O Independent Gateway httpd.conf tem a diretiva httpd padrão do Apache `[ProxyPreserveHost](https://httpd.apache.org/docs/2.4/mod/mod_proxy.html#proxypreservehost) On` . Se houver uma circunstância incomum que exija que esteja Desligado ou algum outro valor, esse valor pode ser definido com o item de configuração do TSM `gateway.tsig.proxypreservehost` .
- Você pode precisar de algumas diretivas específicas do módulo para desabilitar seu módulo de autenticação para `<Location "/tsighk">` . Você não pode modificar diretamente esse bloco no arquivo httpd.conf. Em vez disso, você pode fazer outro bloco `<Location "/tsighk">` em seu `gateway.tsig.authn_global_block` e deixar o httpd do Apache mesclá-los logicamente. Por exemplo, algumas versões do mod\_auth\_mellon, um popular módulo de autenticação de código aberto, requerem `MellonEnable Off` para seções onde não se aplica, mesmo se`AuthType None` é definido nessas seções.
- Ao criar uma seção `<Location "/tsighk">` adicional, conforme descrito no item anterior, você pode descobrir que a ordem de aparecimento das várias seções no arquivo httpd.conf faz diferença em como elas afetam umas às outras. A seção padrão `<Location "/tsighk">` aparece antes da seção padrão `<Location "/">`. Se sua experimentação mostrar que alguma ordem diferente é necessária, talvez seja necessário definir outra seção `<Location "/">` em seu bloco `gateway.tsig.authn_global_block`, além de outra seção `<Location "/tsighk">`, nesse caso você pode não precisar de algo em um bloco `gateway.tsig.authn_location_block`.

## Solucionar problemas de configuração do módulo de autenticação personalizado

Uma maneira prática de entender como o Independent Gateway comporá o arquivo httpd.conf é definir os itens de configuração do TSM com valores que apontam para arquivos vazios nos computadores do Independent Gateway. (Os arquivos devem existir, mas podem estar vazios.) Você pode então olhar para o arquivo httpd.conf do Independent Gateway para obter uma compreensão concreta de onde aparecerão as diretivas `Include` os vários arquivos de configuração.

Problemas de configuração no Independent Gateway httpd.conf podem resultar na não inicialização do serviço `tsig-httpd`. Outros problemas de configuração podem interferir no recebimento de atualizações de configuração do serviço complementar do Independent Gateway no cluster do Tableau Server. Uma maneira de recuperar, depois de corrigir o que causou o problema, é copiar `TSIG_DATA/config/httpd.conf.stub` para`TSIG_DATA/config/httpd.conf` e, em seguida, reiniciar o serviço `tsig-httpd`.

Para obter mais dicas de solução de problemas, consulte [Solução de problemas do Independent Gateway do Tableau Server](https://help.tableau.com/current/guides/enterprise-deployment/pt-br/edg_part7.htm#troubleshooting-tableau-server-independent-gateway) no Guia de implantação corporativa (EDG). O EDG fornece exemplos de implantação do Tableau Server no Linux. As etapas de solução de problemas são úteis para as versões Windows ou Linux do Tableau Server.