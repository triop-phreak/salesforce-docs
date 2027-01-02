---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99019fda3d3d211f8e471ecc4f63a9e025dc46e0e57f324fba1bd352c6194bb5
title: Verificar permissões de pasta
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/runas_confirm_read_ex.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/runas_confirm_read_ex.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 71d56a2ca54476dd282c5bc109504d4f45ea1c5cb71ba4c2c53119f4843f06f9
description: Understand folder permissions required by the Run As service account.
---
[Pular para o conteúdo principal](#main-content)

# Verificar permissões de pasta

A conta executada pelo serviço do Tableau Server é chamada de conta de serviço Run As. A conta de serviço Run As requer permissões para recursos específicos de pastas no computador Windows.

Este tópico fornece:

- Uma listagem das permissões exigidas pela conta de serviço Run As.
- Informações sobre a instalação do Tableau Server em locais de instalação não padrão
- Como reaplicar permissões em uma conta de serviço Run As existente com o TSM.

Este tópico refere-se à unidade na qual o Windows como a _unidade do sistema_. A unidade do sistema é equivalente à variável do ambiente do Windows, `%WINDIR%`. A unidade na qual o Tableau Server está instalado é chamada de _unidade de instalação_.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"><col style="width: 20%;"><col style="width: 40%;"><col style="width: 20%;"></colgroup><tbody><tr><th>Recurso</th><th>Unidade do sistema ou de instalação</th><th>Caminho do arquivo</th><th>Permissões exigidas</th></tr><tr><td>pasta</td><td>system</td><td><code>SYSTEMROOT:\windows\system32</code></td><td>Leitura, Listar conteúdo da pasta</td></tr><tr><td>executável</td><td>system</td><td><code>SYSTEMROOT:\windows\system32\cmd.exe</code></td><td>Ler e executar</td></tr><tr><td>Raiz da unidade</td><td>instalação</td><td>raiz, por exemplo, <code>Local Disk (C:)</code></td><td>Leitura, Listar conteúdo da pasta</td></tr><tr><td>pasta</td><td>instalação</td><td><code>PROGRAMFILES\Tableau\Tableau Server</code></td><td>Modificar</td></tr><tr><td>pasta</td><td>instalação (na unidade do sistema)</td><td><code>\ProgramData\Tableau\Tableau Server\</code></td><td>Modificar</td></tr><tr><td>pasta</td><td>instalação (em uma unidade externa ao sistema)</td><td><code>\Tableau\Tableau Server\data\</code></td><td>Modificar</td></tr></tbody></table>

Quando a conta de serviço Run As no TSM é atualizada, um processo em segundo plano configura as permissões de pasta no computador Tableau da conta de serviço Run As especificada.

Nesse caso, onde você está instalando na unidade do sistema na pasta padrão (C:\\Program Files\\Tableau), a configuração das permissões de pasta serão tratadas pelo TSM. Não é necessário verificar ou alterar permissões de pasta nesse caso. Se você instalar o Tableau Server em uma unidade diferente, será necessário configurar algumas permissões manualmente.

## Instalando em um local não padrão

Se você estiver instalando o Tableau Server em um local não padrão em uma unidade diferente, será necessário configurar permissões na pasta de instalação para a conta de serviço Run As, bem como as contas locais predefinidas: Serviço local do serviço de rede e Sistema.

A tabela a seguir descreve as permissões aplicadas caso instale o Tableau Server em um local não padrão. Todas essas permissões são definidas na pasta de instalação e são herdadas pelas subpastas e arquivos na pasta de instalação. Essas permissões são configuradas pelo programa de instalação do Tableau e também são reconfiguradas sempre que você atualiza o Tableau Server para uma nova versão. Alterar as permissões nessas pastas pode prejudicar a funcionalidade.

Para obter mais informações sobre as diferentes contas usadas pelo Tableau Server, consulte [Contas e permissões do Windows](https://help.tableau.com/v0.0/server/pt-br/security_windows_accounts_perms.htm).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><th>Definir permissões para esta conta:</th><th>Permissões exigidas</th></tr><tr><td>A conta de usuário usada para instalar e atualizar o Tableau Server</td><td>Controle total</td></tr><tr><td>A conta de usuário usada para executar comandos TSM</td><td>Controle total</td></tr><tr><td>Conta do sistema</td><td>Controle total</td></tr><tr><td>Executar como conta de serviço, serviço de rede e serviço local</td><td>Ler e executar</td></tr></tbody></table>

## Reaplicar permissões de pastas

Em algumas empresas, Políticas de grupo ou outras soluções de gerenciamento de sistema são usadas para padronizar permissões e contas nos servidores de aplicações. Se sua empresa executar tal solução, configure o sistema para acomodar as permissões de pasta exigidas pela conta de serviço Run As. Se as permissões de pasta para a conta de serviço Run As tiverem sido alteradas, você poderá usar o TSM para reaplicar as permissões. Consulte [Alteração de uma conta de serviço Run As de domínio existente para uma conta diferente](https://help.tableau.com/v0.0/server/pt-br/runas_acct.htm#Reapplyi).