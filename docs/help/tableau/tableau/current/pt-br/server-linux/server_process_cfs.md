---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3cb10d400f2eda5003c6ec93102077415b470d5ea00ba03be24433589ea06914
title: Serviço de arquivo do cliente do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_process_cfs.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_process_cfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8ca256cdc233042799627f9a5f7c3402bd4206acf76bfaa0f5fce9a6121d39d
description: Understand the Tableau Server Client File Service (CFS).
---
[Pular para o conteúdo principal](#main-content)

# Serviço de arquivo do cliente do Tableau Server

O Serviço de arquivo do cliente (CFS) armazena e distribui os arquivos necessários para o TSM (por exemplo, certificados, arquivos de personalização etc.). Os arquivos gerenciados pelo Serviço de arquivos do cliente são renomeados e ofuscados antes de serem distribuídos pela implantação. Esse processo também parametriza os atributos de arquivo exigidos pelos serviços do Tableau. Como resultado, os arquivos não são mapeados para um único local de arquivo no sistema de arquivos. Certifique-se de ter um backup off-box de todos os arquivos gerenciados pelo

Os seguintes arquivos são gerenciados por CFS:

- Arquivo de certificado SAML
- Arquivo-chave SAML
- Arquivo de metadados IdP SAML
- OpenID.static.file
- Arquivo Kerberos.keytab
- Arquivo keytab do Kerberos LDAP
- Arquivo de conf. Kerberos LDAP
- Arquivo de certificado SSL mútuo
- Arquivo de revogação SSL mútuo
- Arquivo de logotipo do cabeçalho de personalização
- Arquivo de logotipo de logon de personalização
- Arquivo de logotipo compacto de personalização

Os seguintes arquivos não são gerenciados ou distribuídos por CFS:

- Arquivos SSL externo. Os arquivos de certificado e chave para SSL externo são armazenados e gerenciados pelo Serviço de coordenação. Você não precisa distribuir manualmente esses arquivos.
- Arquivos SSL para armazenamento de identidade externo. Você deve distribuir manualmente o arquivo de certificado SSL para cada nó no cluster. Consulte [Configurar canal criptografado no armazenamento de identidade externo LDAP](https://help.tableau.com/current/server-linux/pt-br/config_encrypt_ldap.htm).

O Serviço de arquivo do cliente funciona de maneira muito semelhante ao Armazenamento de arquivos para os arquivos necessários aos serviços de negócios. Por padrão, o CFS é instalado somente no nó inicial da instalação do Tableau Server. Para configurar o CFS para alta disponibilidade, recomendamos a configuração de uma instância do CFS em cada um dos nós em que o Serviço de coordenação for implantado.

Em um cluster, se um nó que está executando sua única instância do CFS falhar, todos os arquivos gerenciados pelo CFS serão perdidos e você precisará preencher novamente esses arquivos do CFS, reimportando certificados e imagens personalizadas e fazendo quaisquer alterações de configuração relacionadas.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Client File Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">O status do processo de  Client File Service não está visível na página Status. Use a CLI do TSM para exibir o status. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm" class="xref">Exibir o status de processos do servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registros</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Os logs gerados pelo processo do  Client File Service são encontrados em <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>clientfileservice</code>. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/logs_loc.htm" class="xref">Locais de arquivo de registro e registros do Tableau Server</a>.</td></tr></tbody></table>

O que acontece quando ocorre uma falha em um processo do CFS? Nada, desde que ainda haja pelo menos um processo do CFS funcionando no cluster. O controlador redirecionará as solicitações de transferência de arquivos para o outro processo do CFS em funcionamento.

Os processos do Serviço de arquivo do cliente com falha são reiniciados automaticamente, desde que o computador não tenha problemas.