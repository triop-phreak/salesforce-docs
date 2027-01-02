---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f811dc9302a899c5b1f773079d92ff964be8af87383502420b6e4665afc62fd5
title: tsm customize
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/cli_customize.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/cli_customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c0825b071dc0acafae3531f2182a286136485d4e86b2905ac9bd957e2ff5ea1
description: Reference for the tsm customize command to brand the Tableau Server browser experience.
---
[Pular para o conteúdo principal](#main-content)

# tsm customize

É possível usar o comando `tsm customize` para personalizar o visual e a sensação da experiência de navegação do cliente do Tableau Server.

![Página Explorar do Tableau Server.](/tableau/current/pt-br/server-linux/pt-br/Img/custom_namelogo.png)

| Logotipo | Sinalizador de opção | Tamanho mínimo/Tamanho máximo, em pixels | Tamanho recomendado, em pixels |
| --- | --- | --- | --- |
| **A** - Logotipo da guia Janela | não pode ser alterado | não pode ser alterado | não pode ser alterado |
| **B** - Nome do servidor | `--server-name` | não se aplica | não se aplica |
| **C** - Logotipo do cabeçalho | `--header-logo` | 32 por 32 mín., 160 por 160 máx. | 48 por 48 |
| **Não mostrado** - Logotipo de logon | `--signin-logo` | 3000 x 3000 máx. |   |
| Logotipo do cabeçalho/Logotipo de logon | `--logo` | 32 por 32 mín., 160 por 160 máx. | 48 por 48 |
| **Não mostrado** - Logotipo mostrado quando o painel de navegação é minimizado | `--compact-logo` | 32 por 32 máx | 32 por 32 |

Os arquivos de imagem usados devem estar no formato GIF, JPEG ou PNG.

As cores de fundo no cabeçalho e na página de logon não são iguais. Se você usar a mesma imagem para ambos os locais (se usar a opção `--logo`, por exemplo), o logotipo pode ter uma aparência diferente dependendo do local onde aparece na interface do servidor.

Como parte do seu plano de recuperação de desastres, recomendamos manter um backup dos arquivos de imagem de personalização em um local seguro fora do Tableau Server. Os arquivos de imagem adicionados ao Tableau Server serão armazenados e distribuídos a outros nós pelo Serviço de Arquivos do Cliente. No entanto, os arquivos não são armazenados em um formato recuperável. Consulte [Serviço de arquivo do cliente do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_process_cfs.htm).

### Sinopse

`tsm customize [options] [global options]`

Após executar o comando `customize`, você deve executar o comando a seguir para aplicar as alterações:

`tsm pending-changes apply`

### Opções

**Observação:** use o caminho e o nome do arquivo de imagem não pode incluir espaços.

\--compact-logo "<path-to-logo>"

Opcional.

Especifique um caminho para o arquivo de imagem que será exibido quando o tamanho do painel de navegação é minimizado. O tamanho máximo (e ideal) é 32 por 32 pixels.

\--header-logo "<path-to-logo>"

Opcional.

Especifique um caminho para o arquivo de imagem que será exibido apenas no cabeçalho.

\--logo "<path-to-logo>"

Opcional.

Caminho para um único arquivo de imagem que será exibido para o cabeçalho e a janela de logon.

\--restore-defaults

Opcional.

Redefine todas as opções de personalização para o estado de instalação padrão.

\--server-name <server\_name>

Opcional.

O nome do servidor que aparece na guia, nas dicas de ferramenta e nas mensagens do navegador.

\--signin-logo "<path-to-logo>"

Opcional.

Especifica um caminho para o arquivo de imagem que será exibido apenas na janela de logon.

## Opções globais

\-h, --help

Opcional.

Exibir a ajuda do comando.

\-p, --password <senha>

Obrigatório, com `-u` ou `--username` se não tiver sessões ativas.

Especificar a senha do usuário especificado no `-u` ou `--username`.

Se a senha tiver espaços ou caracteres especiais, coloque-a entre aspas:

`--password 'my password'`

\-s, --server https://<hostname>:8850

Opcional.

Usar o endereço definido para o Gerenciador de serviços do Tableau. A URL deve começar com `https`, incluir a porta 8850 e usar o nome do servidor, não o endereço IP. Por exemplo, `https://<tsm_hostname>:8850`. Se nenhum servidor for especificado, o `https://<localhost | dnsname>:8850` é considerado.

\--trust-admin-controller-cert

Opcional.

Use este sinalizador para confiar no certificado autoassinado do controlador TSM. Para obter mais informações sobre confiança de certificado e conexões CLI, consulte [Conexão de clientes do TSM](https://help.tableau.com/current/server-linux/pt-br/tsm_overview.htm#Connecti).

\-u, --username <usuário>

Obrigatório se nenhuma sessão estiver ativa, com `-p` ou `--password`.

Especificar uma conta de usuário. Se não incluir essa opção, o comando é executado usando as credenciais de logon.