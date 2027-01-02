---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0abb8ef154db88ba30c424dc0a49176d50a123ca9cc18b4313e3fc3a6e06a762
title: tsm security
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/cli_security_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/cli_security_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 43798c124029bcf222ccb98011e80c86d445d02a128141e447885c723b77b334
description: Reference for tsm security commands to configure external gateway SSL and repository (Postgres) SSL.
---
[Pular para o conteúdo principal](#main-content)

# tsm security

Use os comandos `tsm security` para configurar o suporte do Tableau Server a SSL externo (gateway) ou SSL de repositório (Postgres).A configuração do Repositório SSL inclui a opção para habilitar o SSL por meio de conexões diretas dos clientes do Tableau — incluindo o Tableau Desktop, Tableau Mobile e navegadores da Web — com o repositório.

- [tsm security authorize-credential-migration](#authorize-credential-migration)
- [tsm security cancel-credential-migrations](#cancel-credential-migrations)

- tsm security coordination-service-internal-cert
    - [tsm security coordination-service-internal-cert set](#coordination-service-internal-cert-set)
    - [tsm security coordination-service-internal-cert reset](#coordination-service-internal-cert-reset)
    - [tsm security coordination-service-internal-cert list](#coordination-service-internal-cert-list)
- tsm security custom-cert
    - [tsm security custom-cert add](#custom-cert-add)
    - [tsm security custom-cert delete](#custom-cert-delete)
    - [tsm security custom-cert list](#custom-cert-list)

- tsm security custom-indexandsearch-ssl
    - [tsm security custom-indexandsearch-ssl add](#custom-indexsearch-add)
    - [tsm security custom-indexandsearch-ssl list](#custom-indexsearch-list)

- tsm security custom-tsm-ssl
    - [tsm security custom-tsm-ssl disable](#custom-tsm-ssl-disable)
    - [tsm security custom-tsm-ssl enable](#custom-tsm-ssl-enable)
    - [tsm security custom-tsm-ssl list](#custom-tsm-ssl-list)

- tsm security external-ssl
    - [tsm security external-ssl disable](#external-ssl-disable)
    - [tsm security external-ssl enable](#external-ssl-enable)
    - [tsm security external-ssl list](#external-ssl-list)
- tsm security internal-cert
    - [tsm security internal-cert list](#internal-cert-list)
    - [tsm security internal-cert reset](#internal-cert-reset)
    - [tsm security internal-cert reset-all](#internal-cert-reset-all)
    - [tsm security internal-cert set](#internal-cert-set)
    - [tsm security internal-cert set-all](#internal-cert-set-all)
- tsm security kms
    - [tsm security kms set-mode aws](#kms-set-aws)
    - [tsm security kms set-mode azure](#kms-set-azure)
    - [tsm security kms set-mode local](#kms-set-local)
    - [tsm security kms status](#kms-status)
- tsm security maestro-rserve-ssl
    - [tsm security maestro-rserve-ssl disable](#maestro-rserve-ssl-disable)
    - [tsm security maestro-rserve-ssl enable](#maestro-rserve-ssl-enable)
- tsm security maestro-tabpy-ssl
    - [tsm security maestro-tabpy-ssl disable](#maestro-tabpy-ssl-disable)
    - [tsm security maestro-tabpy-ssl enable](#maestro-tabpy-ssl-enable)
- [tsm security regenerate-internal-tokens](#regenerate-tokens)
- tsm security repository-ssl
    - [tsm security repository-ssl disable](#postgres-ssl-disable)
    - [tsm security repository-ssl enable](#postres-ssl-enable)
    - [tsm security repository-ssl get-certificate-file](#postgres-ssl-cert)
    - [tsm security repository-ssl list](#postgres-ssl-list)
- [tsm security rotate-coordination-service-secrets](#tsm_security_rotate-coordination-service-secrets)
- A partir da versão 2020.2, para configurar as extensões de análise Rserve e TabPy, use as páginas administrativas do Tableau Server.Consulte [Configurar conexões com extensões do Analytics](https://help.tableau.com/current/server-linux/pt-br/config_r_tabpy.htm).

## Pré-requisitos

Antes de configurar o SSL, você precisa adquirir certificados e copiá-los para o computador que executa o processo de gateway do Tableau Server.É necessária uma preparação adicional para habilitar as conexões diretas dos clientes.Para obter mais informações, consulte os artigos a seguir:

[Configurar o SSL para tráfego de HTTP externo e do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/ssl_config.htm)

[Como configurar o SSL para comunicação interna com o Postgres](https://help.tableau.com/current/server-linux/pt-br/ssl_config_postgres.htm)

 Para obter informações sobre o SSL mútuo (duas vias), consulte [Configurar autenticação do SSL mútuo](https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm) e [comandos tsm authentication mutual-ssl](https://help.tableau.com/current/server-linux/pt-br/cli_authentication_tsm.htm#TSMMutualSSL).

## tsm security authorize-credential-migration

Autoriza um usuário do Tableau a migrar credenciais inseridas de uma instalação do Tableau Server para um site do Tableau Cloud usando Content Migration Tool.Os dois sites Tableau Server e Tableau Cloud devem ter licença de Advanced Management para migração do conteúdo.Para obter mais informações, veja [Migrar pastas de trabalho e fontes de dados com credenciais inseridas](https://help.tableau.com/current/server-linux/pt-br/cmt-migration_embedded_credentials.htm).

Você pode cancelar a autorização usando o comando [`tsm security cancel-credential-migrations`](#cancel-credential-migrations).

### Sinopse

`tsm security authorize-credential-migration --source-site-url-namespace <Tableau Server site ID> --destination-site-url-namespace <Tableau Cloud site ID> --destination-server-url <Tableau Cloud site url> --authorized-migration-runner <username> --destination-public-encryption-key <public key>`

### Opções

\--source-site-url-namespace

Obrigatório.ID do site do Tableau Server.A ID do site é usada na URL para identificá-lo com exclusividade.

Por exemplo, um site chamado West Coast Sales pode ter uma ID west-coast-sales.

\--destination-site-url-namespace

Obrigatório.ID do site do Tableau Cloud.A ID do site é usada na URL para identificá-lo com exclusividade.

\--destination-server-url

Obrigatório.URL do pod que seu site do Tableau Cloud é implantado.A URL especificada deve incluir uma barra final (`/`).

Seu pod é mostrado na primeira parte da URL do site após entrar no Tableau Cloud.Por exemplo, `https://10az.online.tableau.com/` é o pod Estados Unidos - Oeste (10AZ).Para obter mais informações sobre pods, consulte a página [Salesforce Trust](https://status.salesforce.com/products/tableau).

\--authorized-migration-runner

Obrigatório.Nome de usuário do Tableau Server autorizado a migrar credenciais inseridas.

\--destination-public-encryption-key

Obrigatório.Especifique a chave pública gerada no site Tableau Cloud.

\--expiration-time-in-days

Opcional.O número de dias antes de uma senha expirar.O valor padrão é 7 dias.

**Versão:** descontinuado na versão 2023.1.A partir de 2023.1.0 esta opção não será mais válida e gerará um erro se usada.O valor de expiração é codificado como 7 dias.

### Exemplo

O exemplo a seguir autoriza o usuário “admin” a migrar pastas de trabalho e fontes de dados publicadas com credenciais inseridas do site “ExampleA” do Tableau Server para o site “ExampleB” do Tableau Cloud.A autorização expira em 9 dias.

`tsm security authorize-credential-migration --source-site-url-namespace ExampleA --destination-site-url-namespace ExampleB --destinationServerUrl https://10ay.online.tableau.com/ --authorized-migration-runner admin --destination-public-encryption-key <public key> --expiration-time-in-days 9`

## tsm security cancel-credential-migrations

Cancela autorizações concedidas para migrar credenciais inseridas usando Content Migration Tool.Para obter mais informações, veja Migração de pastas de trabalho e fontes de dados com credenciais inseridas.

### Sinopse

`tsm security cancel-credential-migrations --source-site-url-namespace <Tableau Server site ID>`

### Opções

\--source-site-url-namespace

Obrigatório.ID do site do Tableau Server.A ID do site é usada na URL para identificá-lo com exclusividade.

Por exemplo, um site chamado West Coast Sales pode ter uma ID west-coast-sales.

## tsm security coordination-service-internal-cert list

**Versão:** adicionado na versão 2026.3.0

Liste o certificado configurado do serviço de coordenação (ZooKeeper).

### Sinopse

`tsm security coordination-service-internal-cert list [global options]`

## tsm security coordination-service-internal-cert reset

**Versão:** adicionado na versão 2026.3.0

Reverta o serviço de coordenação (ZooKeeper) para um certificado autoassinado gerado pelo TSM.Assim como ao definir o certificado, isso inicia uma rotação contínua em todo o cluster.

### Sinopse

`tsm security coordination-service-internal-cert reset [global options]`

## tsm security coordination-service-internal-cert set

**Versão:** adicionado na versão 2026.3.0

Definir um certificado mTLS personalizado para o serviço de coordenação (ZooKeeper).Como o Serviço de coordenação usa um namespace ZooKeeper separado e uma rotação três fases, ele é configurado com seu próprio comando, em vez de com `[tsm security internal-cert set](#internal-cert-set)`.

Definir este certificado aciona uma rotação contínua de três fases (confiança dupla) em todo o cluster que leva aproximadamente 10 a 15 minutos.

**Cuidado**: devido a uma dependência circular, uma rotação com falha do serviço de coordenação pode ser difícil de recuperar, e o caminho de recuperação dedicado envolve tempo de inatividade.Devido ao alto risco desta implantação, recomendamos validar primeiro a compatibilidade deste certificado de serviço em um ambiente de não produção.Para ver as etapas de recuperação, consulte [Configuração de certificados personalizados internos para o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/internal-certs-server.htm#recover-coordination-service-cert).

### Sinopse

`tsm security coordination-service-internal-cert set --server-cert <file.crt> --server-key <file.key> --client-cert <file.crt> --client-key <file.key> [--server-chain <file.crt>] [--client-chain <file.crt>] [--server-passphrase <passphrase>] [--client-passphrase <passphrase>] [global options]`

### Opções

\--server-cert <file.crt>

Obrigatório.Especifique o caminho para um arquivo de certificado do servidor X.509 codificado por PEM válido.

\--server-key <file.key>

Obrigatório.Especifique o caminho para um arquivo de chave privada do servidor RSA ou ECC válido (PKCS#1 ou PKCS#8).

\--client-cert <file.crt>

Obrigatório.Especifique o caminho para um arquivo de certificado de cliente X.509 codificado por PEM válido.

\--client-key <file.key>

Obrigatório.Especifique o caminho para um arquivo de chave privada do cliente RSA ou ECC válido (PKCS#1 ou PKCS#8).

\--server-chain <file.crt>

Opcional.Especifique o caminho para o arquivo de cadeia de certificado do servidor.

\--client-chain <file.crt>

Opcional.Especifique o caminho para o arquivo de cadeia de certificado do cliente.

\--server-passphrase <passphrase>

Opcional.A frase secreta para um arquivo de chave privada criptografada do servidor.

\--client-passphrase <passphrase>

Opcional.A frase secreta para um arquivo criptografado de chave privada do cliente.

## tsm security custom-cert add

Este comando é específico para conexões entre um servidor SMTP e o Tableau Server.

Adiciona um certificado CA personalizado ao Tableau Server.Esse certificado é usado opcionalmente para estabelecer confiança na comunicação TLS entre um servidor SMTP e o Tableau Server.

Se já existir um certificado personalizado, esse comando falhará.Você pode remover o certificado personalizado existente usando o comando `tsm security custom-cert delete` .

**Nota**: o certificado adicionado com esse comando pode ser usado por outros serviços do Tableau Server para conexões TLS.

Como parte do seu plano de recuperação de desastres, recomendamos manter um backup do arquivo de certificado em um local seguro fora do Tableau Server.O arquivo de certificado adicionado ao Tableau Server será armazenado e distribuído a outros nós pelo Serviço de arquivos do cliente.No entanto, o arquivo não é armazenado em um formato recuperável.Consulte [Serviço de arquivo do cliente do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_process_cfs.htm).

### Sinopse

`tsm security custom-cert add --cert-file <file.crt> [global options]`

### Opções

\-c, --cert-file <file.crt>

Obrigatório.Especifica o nome de um arquivo de certificado no formato PEM ou DER válido.

## tsm security custom-cert delete

Este comando é específico para conexões entre um servidor SMTP e o Tableau Server.

Remove o certificado personalizado existente do servidor.Isso permite adicionar um novo certificado personalizado.

### Sinopse

`tsm security custom-cert delete[global options]`

## tsm security custom-cert list

Este comando é específico para conexões entre um servidor SMTP e o Tableau Server.

Liste os detalhes do certificado personalizado usado para conexões entre um servidor SMTP e Tableau Server.

### Sinopse

`tsm security custom-cert list[global options]`

## tsm security custom-indexandsearch-ssl add

Adicione certificados personalizados para Index and Search Server para Tableau Server 2023.1 e mais recente.A implementação de SSL é baseada na implementação de TLS do Opensearch.org.Consulte [Configuração de certificados TLS](https://opensearch.org/docs/latest/security/configuration/tls/) para obter maiores informações.

\--admin <file.crt>

Obrigatório.

Arquivo de certificado do Administrador.Especifique o caminho para um certificado x509 codificado por PEM válido com a extensão .crt.

\--admin-key <file.key>

Obrigatório.

Especifique o caminho para um arquivo de chave privada RSA ou DSA válido (PKCS#8), com a extensão .key por convenção.

\-- ca <file.crt>

Obrigatório.

Arquivo CA confiável.Especifique o caminho para um certificado x509 codificado por PEM válido com a extensão .crt.

\--node <file.crt>

Obrigatório.

Arquivo de certificado do Nó.Especifique o caminho para um certificado x509 codificado por PEM válido com a extensão .crt.Este comando distribuirá este certificado para cada nó no cluster.Use um certificado curinga para permitir a matriz completa de nomes distintos (DNs) do nó em um único certificado.

\-- node-key <file.key>

Obrigatório.

Especifique o caminho para um arquivo de chave privada RSA ou DSA válido (PKCS#8), com a extensão .key por convenção.

### Sinopse

`tsm security custom-indexandsearch-ssl add --node <file.crt> --admin <file.crt> --node-key <file.key> --admin-key <file.key> --ca <file.crt> [parameters] [global options]`

## tsm security custom-indexandsearch-ssl list

Liste os detalhes da configuração do certificado personalizado SSL do Index and Search Server.

### Sinopse

`tsm security custom-indexandsearch-ssl list[global options]`

## tsm security custom-tsm-ssl disable

Desative o certificado SSL personalizado para conexões com o TSM Controller.Reverta para um certificado autoassinado gerenciado automaticamente.

### Sinopse

`tsm security custom-tsm-ssl disable [global options]`

## tsm security custom-tsm-ssl enable

Habilite o certificado SSL personalizado para conexões com o TSM Controller para Tableau Server 2023.1 e mais recente.Se você já ativou o SSL e precisa atualizar um certificado expirado, use este comando.

\-cf,--cert-file <file.crt>

Obrigatório.

Especifique o caminho para um certificado x509 codificado por PEM válido com a extensão .crt.O nome da entidade no certificado deve corresponder ao nome do host ou endereço IP do computador do Tableau no qual o Controlador de administração está sendo executado.Por padrão, o Controlador de administração é executado no nó inicial de uma implantação do Tableau Server.

\-kf,--key-file <file.key>

Obrigatório.

Especifique o caminho para o arquivo de chave privada RSA ou DSA válido (PKCS#8), com a extensão .key por convenção.Essa chave não pode ser protegida por senha.

\--chain-file <file.crt>

Opcional.

Especifique o caminho para um arquivo de cadeia de certificado (.crt)

O arquivo de cadeia é uma concatenação de todos os certificados que formam a cadeia de certificados para o certificado do servidor.

Todos os certificados no arquivo devem ser x509 codificados por PEM e o arquivo deve ter a extensão .crt (não .pem).

\--skip-validation

Opcional

Pase por esta opção para ignorar a verificação raiz da autoridade de certificação.

### Sinopse

`tsm security custom-tsm-ssl enable --key-file <file.key> --cert-file <file.crt> [global options]`

## tsm security custom-tsm-ssl list

Liste detalhes da configuração do certificado personalizado.

### Sinopse

`tsm security custom-tsm-ssl list[global options]`

## tsm security external-ssl disable

Remove os ajustes de configuração de SSL atuais do servidor e interrompe o tráfico de criptografia entre clientes externos e o servidor.

### Sinopse

`tsm security external-ssl disable [global options]`

## tsm security external-ssl enable

Habilita e especifica certificado e arquivos chave do SSL por comunicação HTTP externa.

### Sinopse

`tsm security external-ssl enable --cert-file <file.crt> --key-file <file.key> [options] [global options]`

### Opções

\--cert-file <arquivo .crt>

Obrigatório.Especificar o nome de um certificado PEM-encoded x509 válido com a extensão .crt.

\--key-file <file.key>

Obrigatório.Especificar um arquivo-chave privado RSA ou DSA válido, com a extensão .key por convenção.

\--chain-file <chainfile.crt>

Especificar o arquivo de cadeia de certificado (.crt)

Um arquivo de cadeia de certificado é necessário para o Tableau Desktop no Mac.Em alguns casos, um arquivo de cadeia de certificado pode ser necessário para o Tableau Mobile.

Alguns fornecedores de certificado emitem dois certificados para o Apache.O segundo certificado é um arquivo de cadeia, que é uma concatenação de todos aqueles que formam a cadeia de certificados para o certificado do servidor.

Todos os certificados no arquivo devem ser x509 codificados por PEM e o arquivo deve ter a extensão .crt (não .pem).

\--passphrase

Opcional.Frase de segurança do arquivo de certificado.A frase de segurança inserida será criptografada em períodos de inatividade.

**Observação:** se você criar um arquivo de chave de certificado com uma frase de segurança, não será possível reutilizar a chave de certificado SSL para SAML.

\--protocols <list protocols>

Opcional.Liste as versões do protocolo de Segurança de camada de transporte (TLS) que deseja permitir ou cancelar a permissão.

O TLS é uma versão aprimorada do SSL.O Tableau Server usa o TLS para autenticar e criptografar conexões.Os valores aceitos incluem versões de protocolo compatíveis com o Apache.Para desaprovar um protocolo, proceda a versão do protocolo com um caractere de subtração (-).

Ajuste padrão: `"all, -SSLv2, -SSLv3"`

Esse padrão não permite de maneira explícita que clientes usem os protocolos do SSL v2 ou do SSL v3 para se conectarem ao Tableau Server.Entretanto, recomendamos cancelar também as permissões do TLS v1 e do TLS v1.1.

Antes de negar uma versão específica do TLS, verifique se os navegadores que os usuários usam para conectarem-se ao Tableau Server suportam o TLS v1.2.Pode ser necessário preservar o suporte para TLSv1.1 até que os navegadores sejam atualizados.

Caso o suporte a TLS v1 ou v1.1 não seja necessário, use o comando a seguir para permitir o TLS v1.2 (usando o valor de `all`) e negar explicitamente o SSL v2, SSL v3, TLS v1 e o TLS v1.1.

`tsm security external-ssl enable --cert-file file.crt --key-file file.key --protocols "all -SSLv2 -SSLv3 -TLSv1 -TLSv1.1"`

## tsm security external-ssl list

Mostra uma lista de ajustes relacionados à configuração de SSL externo de gateway.Na lista, encontram-se nomes de arquivos de certificado em uso, mas não seus nomes.

### Sinopse

`tsm security external-ssl list [global options]`

## tsm security internal-cert list

**Versão:** adicionado na versão 2026.3.0

Liste os certificados internos configurados.Execute o comando sem a opção `--name` para exibir os nomes de serviços disponíveis.Especifique `--name` para exibir a configuração de um único serviço.

### Sinopse

`tsm security internal-cert list [--name <service>] [global options]`

### Opções

\--name <service>

Opcional.O nome de um único serviço interno.Se omitido, o comando lista os nomes de serviço disponíveis.

## tsm security internal-cert reset

**Versão:** adicionado na versão 2026.3.0

Reverta um único serviço interno para um certificado autoassinado gerado pelo TSM.Na maioria dos casos de falha, executar esse comando é suficiente para retornar o serviço a um estado limpo de certificado autoassinado.

Este comando prepara uma alteração pendente.Para aplicá-la, execute `tsm pending-changes apply`.

### Sinopse

`tsm security internal-cert reset --name <service> [global options]`

### Opções

\--name <service>

Obrigatório.O nome do serviço interno a ser redefinido.Para ver os nomes de serviços disponíveis, execute `tsm security internal-cert list`.

## tsm security internal-cert reset-all

**Versão:** adicionado na versão 2026.3.0

Reverta todos os serviços internos para certificados autoassinados gerados pelo TSM.Na maioria dos casos de falha, executar esse comando é suficiente para retornar todos os serviços a um estado limpo de certificado autoassinado.

Como o [`tsm security internal-cert set-all`](#internal-cert-set-all), este comando é executado imediatamente e reinicia o Tableau Server.Não execute um `tsm pending-changes apply` separado.Use `--ignore-prompt` para ignorar a confirmação de reinicialização.

### Sinopse

`tsm security internal-cert reset-all [--exclude <targets>] [--ignore-prompt] [global options]`

### Opções

\--exclude <targets>

Opcional.Uma lista de destinos a serem excluídos da redefinição.Os destinos válidos são `globalCert`, `repositorySSL`, `openSearch`, `controllerSSL`, `coordinationService` ou qualquer nome de serviço individual retornado por `tsm security internal-cert list`.

\--ignore-prompt

Opcional.Execute a reinicialização (se necessário) sem solicitar confirmação.

## tsm security internal-cert set

**Versão:** adicionado na versão 2026.3.0

Defina um certificado personalizado para um único serviço interno.Para serviços mTLS, também é necessário fornecer o certificado e a chave do cliente usando as opções `--client-cert-file` e `--client-key-file`.

Este comando prepara uma alteração pendente.Para aplicá-la, execute `tsm pending-changes apply`.

**Observação**: este comando usa a opção `--chain` para especificar o arquivo de cadeia de certificado.O comando em lote [`tsm security internal-cert set-all`](#internal-cert-set-all) usa `--chain-file` para o mesmo propósito.

### Sinopse

`tsm security internal-cert set --name <service> --cert-file <file.crt> --key-file <file.key> [--chain <file.crt>] [--passphrase <passphrase>] [--client-cert-file <file.crt>] [--client-key-file <file.key>] [--client-chain <file.crt>] [--client-passphrase <passphrase>] [global options]`

### Opções

\--name <service>

Obrigatório.O nome do serviço interno a ser configurado.Para ver os nomes de serviços disponíveis, execute `tsm security internal-cert list`.

\--cert-file <file.crt>

Obrigatório.Especifique o caminho para um arquivo de certificado do servidor X.509 codificado por PEM válido.

\--key-file <file.key>

Obrigatório.Especifique o caminho para um arquivo de chave privada RSA ou ECC válido (PKCS#1 ou PKCS#8).

\--chain <file.crt>

Opcional.Especifique o caminho para o arquivo de cadeia de certificado.Consulte os [tsm security](#internal-cert-prerequisites) para requisitos de cadeia.

\--passphrase <passphrase>

Opcional.A frase secreta para um arquivo de chave privada criptografado.

\--client-cert-file <file.crt>

Obrigatório para serviços mTLS.Especifique o caminho para um arquivo de certificado de cliente X.509 codificado por PEM válido.

\--client-key-file <file.key>

Obrigatório para serviços mTLS.Especifique o caminho para um arquivo de chave privada do cliente RSA ou ECC válido (PKCS#1 ou PKCS#8).

\--client-chain <file.crt>

Opcional.Para serviços mTLS, especifique o caminho para o arquivo de cadeia de certificado do cliente.

\--client-passphrase <passphrase>

Opcional.Para serviços mTLS, a frase secreta para um arquivo criptografado de chave privada do cliente.

### Exemplo

O exemplo a seguir define um certificado personalizado para o serviço `hyper` e, em seguida, aplica a alteração pendente:

`tsm security internal-cert set --name hyper --cert-file server.crt --key-file server.key --chain chain.crt`

`tsm pending-changes apply`

## tsm security internal-cert set-all

**Versão:** adicionado na versão 2026.3.0

Aplique um conjunto de certificados em todos os serviços internos de uma vez.Isso configura os 12 tipos de certificado interno juntamente com os três subsistemas preexistentes (SSL do Repositório, SSL do controlador do TSM e OpenSearch), para um total de 15 certificados internos.

**Nota**: o comando `set-all` é uma conveniência que aplica o mesmo material de certificado em todos os serviços.Configurar cada certificado individualmente com [`tsm security internal-cert set`](#internal-cert-set) é mais forte do ponto de vista da segurança.

Ao contrário de `tsm security internal-cert set`, este comando é executado imediatamente: ele interrompe, reconfigura e reinicia o próprio Tableau Server.Não execute um `tsm pending-changes apply` separado.Use `--ignore-prompt` para ignorar a confirmação de reinicialização.

A implantação acontece em aproximadamente três grupos: serviços de negócios, controlador do TSM e serviço de coordenação.Se ocorrer uma falha no meio do processo, a implantação para nesse ponto.Use [`tsm security internal-cert reset-all`](#internal-cert-reset-all) para retornar a um estado limpo, ou corrija o problema e reaplique.

**Observação**: este comando usa a opção `--chain-file` para especificar o arquivo de cadeia de certificado.O comando de serviço único [`tsm security internal-cert set`](#internal-cert-set) usa `--chain` para a mesma finalidade.

### Sinopse

`tsm security internal-cert set-all --cert-file <file.crt> --key-file <file.key> --client-cert-file <file.crt> --client-key-file <file.key> [--chain-file <file.crt>] [--passphrase <passphrase>] [--client-passphrase <passphrase>] [--exclude <targets>] [--ignore-prompt] [global options]`

### Opções

\--cert-file <file.crt>

Obrigatório.Especifique o caminho para um arquivo de certificado do servidor X.509 codificado por PEM válido.Este certificado é mapeado para os certificados de nó e serviço.

\--key-file <file.key>

Obrigatório.Especifique o caminho para um arquivo de chave privada do servidor RSA ou ECC válido (PKCS#1 ou PKCS#8).

\--client-cert-file <file.crt>

Obrigatório.Especifique o caminho para um arquivo de certificado de cliente X.509 codificado por PEM válido.Este certificado é mapeado para o cliente do ActiveMQ e o administrador do OpenSearch.

\--client-key-file <file.key>

Obrigatório.Especifique o caminho para um arquivo de chave privada do cliente RSA ou ECC válido (PKCS#1 ou PKCS#8).

\--chain-file <file.crt>

Opcional.Especifique o caminho para o arquivo de cadeia de certificado.Esta cadeia é mapeada para a autoridade de certificação do OpenSearch.Consulte os [tsm security](#internal-cert-prerequisites) para requisitos de cadeia.

\--passphrase <passphrase>

Opcional.A frase secreta para um arquivo de chave privada criptografada do servidor.

\--client-passphrase <passphrase>

Opcional.A frase secreta para um arquivo criptografado de chave privada do cliente.

\--exclude <targets>

Opcional.Uma lista de destinos a serem excluídos da operação.Os destinos válidos são `globalCert`, `repositorySSL`, `openSearch`, `controllerSSL`, `coordinationService` ou qualquer nome de serviço individual retornado por `tsm security internal-cert list`.

Para usar o certificado compartilhado para todos os serviços, exceto um, exclua esse serviço aqui e, em seguida, substitua-o pelo próprio comando `tsm security internal-cert set` do serviço.O último comando aplicado determina qual certificado está em uso.

\--ignore-prompt

Opcional.Execute a reinicialização (se necessário) sem solicitar confirmação.Esta opção apenas cancela o prompt; o comportamento de reinicialização permanece inalterado.

### Exemplo

O exemplo a seguir aplica um conjunto de certificados em todos os serviços internos, exceto o controlador do TSM, sem solicitar reinicialização:

`tsm security internal-cert set-all --cert-file server.crt --key-file server.key --client-cert-file client.crt --client-key-file client.key --chain-file chain.crt --exclude controllerSSL --ignore-prompt`

## tsm security kms set-mode aws  

Defina o modo do KMS para AWS.

Você precisará da cadeia de caracteres ARN completa do AWS KMS.Essa cadeia de caracteres está na seção "Configuração geral" das páginas de gerenciamento do AWS KMS.O ARN é apresentado neste formato: arn:aws:kms:<region>:<account>:key/<CMK\_ID>, por exemplo, `arn:aws:kms:us-west-2:867530990073:key/1abc23de-fg45-6hij-7k89-1l0mn1234567`.

Para obter mais informações, consulte [Sistema de gerenciamento de chaves da AWS](https://help.tableau.com/current/server-linux/pt-br/security_kms_aws.htm).

### Sinopse

`tsm security kms set-mode aws --key-arn "<arn>" --aws-region "<region>" [global options]`

### Opções

\--key-arn

Obrigatório.A opção `--key-arn` usa uma cópia direta da cadeia de caracteres ARN na seção "Configuração geral" das páginas de gerenciamento do AWS KMS.

\--aws-region

Obrigatório.Especifique uma região, conforme mostrado na coluna Região da [tabela Amazon API Gateway](https://docs.aws.amazon.com/general/latest/gr/rande.html).

### Exemplo

Por exemplo, se a instância de AWS KMS estiver em execução na região `us-west-2` o número da conta será `867530990073` e sua chave CMK será `1abc23de-fg45-6hij-7k89-1l0mn1234567`, então o comando seria:

`tsm security kms set-mode aws --aws-region "us-west-2" --key-arn "arn:aws:kms:us-west-2:867530990073:key/1abc23de-fg45-6hij-7k89-1l0mn1234567"`

## tsm security kms set-mode azure  

Defina o modo KMS para o Azure Key Vault.

**Observação:** o modo KMS será exibido como "Azure Key Vault" quando executar o `tsm security kms status`, mas você define-o como "azure".

Você precisará do nome do Azure Key Vault e do nome da chave no Azure.

Para obter mais informações, consulte [Azure Key Vault](https://help.tableau.com/current/server-linux/pt-br/security_kms_azure.htm).

### Sinopse

`tsm security kms set-mode azure --key-name "<key_name>" --vault-name "<vault_name>" [global options]`

### Opções

\--key-name

Obrigatório.O nome da chave assimétrica armazenada no Azure Key Vault.

\--vault-name

Obrigatório.O nome do Azure Key Vault.

### Exemplo

Por exemplo, se o Azure Key Vault for chamado `tabsrv-keyvault` e a chave for `tabsrv-sandbox-key01` então o comando será:

`tsm security kms set-mode azure --key-name "tabsrv-sandbox-key01" --vault-name "tabsrv-keyvault"`

## tsm security kms set-mode local  

Defina ou redefina o modo do KMS para local.Local é o modo do KMS padrão.Para obter mais informações, consulte [Sistema de gerenciamento de chaves do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/security_kms.htm).

### Sinopse

`tsm security kms set-mode local [global options]`

## tsm security kms status  

Exiba o status da configuração do KMS.O status retornado inclui:

- Status: OK indica que o KMS será acessível pelo Tableau ou pelo nó do controlador, se for uma instalação de vários nós.
- Modo: Local, AWS ou Azure Key Vault.Indica qual modo KMS está sendo usado.
- Criptografe e descriptografe a chave de criptografia principal:
    
    O KMS armazena uma coleção de chaves principais de extração (MEKs).Cada MEK tem:
    
    - Uma ID, por exemplo, 8ddd70df-be67-4dbf-9c35-1f0aa2421521
    - Um status “criptografar ou descriptografar chave” ou “somente descriptografar chave”.Se a chave for "criptografar ou descriptografar", o Tableau Server criptografará os novos dados com ela.Caso contrário, a chave será usada somente para descriptografia
    - Um carimbo de data/hora de criação, por exemplo, “Criado em: 2019-05-29T23:46:54Z”.
    - Primeira transição para criptografar e descriptografar: um carimbo de data/hora indicando quando a chave se tornou uma chave de criptografia ou descriptografia.
    - Transição somente para descriptografia: um carimbo de data/hora indicando quando ocorreu a transição da chave somente para descriptografia.

Outros valores devolvidos dependem do modo KMS.

Quando o modo KMS é AWS, o seguinte é devolvido:

- O ARN (ID) da chave principal do cliente (CMK).
- A região em que a CMK está localizada.
- A ID da chave principal raiz (RMK) em uso.A RMK é uma chave criptografada pela CMK.O Tableau Server descriptografa a CMK fazendo chamadas para o AWS KMS.A RMK é usada para criptografar/descriptografar a chave principal de extração (MEK).A RMK pode mudar, mas haverá somente uma de cada vez.

Quando o modo KMS é o Azure Key Vault, o seguinte é devolvido:

- Nome do cofre: o nome do Azure Key Vault.
- Nome da chave do Azure Key Vault: o nome da chave no cofre.

### Sinopse

`tsm security kms status [global options]`

## tsm security maestro-rserve-ssl disable  

Desative a conexão Rserve.

Para obter mais informações, consulte [Usar scripts R (Rserve) no fluxo](https://help.tableau.com/current/prep/pt-br/prep_scripts._R.htm#configure-rserve-server-for-tableau-server).

## tsm security maestro-rserve-ssl enable  

Configure uma conexão entre um servidor Rserve e o Tableau Server versão 2019.3 ou posterior.

Para obter mais informações, consulte [Usar scripts R (Rserve) no fluxo](https://help.tableau.com/current/prep/pt-br/prep_scripts._R.htm#configure-rserve-server-for-tableau-server).

### Sinopse

`tsm security maestro-rserve-ssl enable --connection-type <maestro-rserve-secure | maestro-rserve> --rserve-host <Rserve IP address or host name> --rserve-port <Rserve port> --rserve-username <Rserve username> --rserve-password <Rserve password> --rserve-connect-timeout-ms <RServe connect timeout>`

### Opções

\--connection-type

Selecione `maestro-rserve-secure` para habilitar uma conexão segura ou `maestro-rserve` para habilitar uma conexão não segura.Se você selecionar `maestro-rserve-secure`, especifique o caminho do arquivo de certificado na linha de comando.

\--rserve-host

Host

\--rserve-port

Porta

\--rserve-username

Username

\--rserve-password

Senha

\--rserve-connect-timeout-ms

O tempo limite de conexão em milissegundos.Por exemplo, `--rserve-connect-timeout-ms 900000`.

## tsm security maestro-tabpy-ssl disable  

Desative a conexão TabPy.

Para obter mais informações, consulte [Usar scripts Python no fluxo](https://help.tableau.com/current/prep/pt-br/prep_scripts_TabPy.htm).

## tsm security maestro-tabpy-ssl enable  

Configure uma conexão entre um servidor TabPy e o Tableau Server versão 2019.3 ou posterior.

Para obter mais informações, consulte [Usar scripts Python no fluxo](https://help.tableau.com/current/prep/pt-br/prep_scripts_TabPy.htm).

### Sinopse

`tsm security maestro-tabpy-ssl enable --connection-type <maestro-tabpy-secure | maestro-tabpy> --tabpy-host <TabPy IP address or host name> --tabpy-port <TabPy port> --tabpy-username <TabPy username> --tabpy-password <TabPy password> --tabpy-connect-timeout-ms <TabPy connect timeout>`

### Opções

\--connection-type

Selecione `maestro-tabpy-secure` para habilitar uma conexão segura ou `maestro-tabpy` para habilitar uma conexão não segura.Se você selecionar `maestro-tabpy-secure`, especifique o -cf<certificate file path> do arquivo de certificado na linha de comando.

\--tabpy-host

Host

\--tabpy-port

Porta

\--tabpy-username

Username

\--tabpy-password

Senha

\--tabpy-connect-timeout-ms

O tempo limite de conexão em milissegundos.Por exemplo, `--tabpy-connect-timeout-ms 900000`.

## tsm security regenerate-internal-tokens  

Esse comando executa as seguintes operações:

1. Interrompa o Tableau Server se ele estiver em execução.
2. Gera novos certificados SSL internos para o repositório Postgres no servidor de pesquisa.
3. Gera novas senhas para todas as senhas gerenciadas internamente.
4. Atualiza todas as senhas do repositório Postgres.
5. Gera uma nova chave de criptografia para o gerenciamento de chaves do ativo e criptografa os dados de chave do ativo com a nova chave.
6. Gera uma nova chave de criptografia para os segredos de configuração (chave principal) e criptografa a configuração com ela.
7. Reconfigura e atualiza o Tableau Server com todos esses segredos.Em uma implantação distribuída, esse comando também distribui a reconfiguração e atualiza todos os nós no cluster.
8. Regenera uma nova chave principal, adiciona-a ao arquivo principal do repositório de chaves e cria novos tokens de segurança para uso interno.
9. Inicia o Tableau Server.

Se você planeja adicionar um nó ao cluster depois de executar esse comando, será necessário gerar um novo arquivo de configuração do nó para atualizar os tokens, chaves e segredos gerados por esse comando.Consulte [Instalar e configurar nós adicionais](https://help.tableau.com/current/server-linux/pt-br/install_additional_nodes.htm).

Para obter mais informações sobre as senhas internas, consulte [Gerenciar segredos do servidor](https://help.tableau.com/current/server-linux/pt-br/security_secret_storage.htm).

### Sinopse

`tsm security regenerate-internal-tokens [options] [global options]`

### Opções

\--ignore-prompt

Opcional.

Execute uma reinicialização (se necessário) sem avisar.Essa opção cancela apenas o prompt.O comportamento de reinicialização fica inalterado.

\--request-timeout <tempo limite em segundos>

Opcional.

Aguarde o tempo predefinido para que o comando seja concluído.O valor padrão é 1800 (30 minutos).

## tsm security repository-ssl disable

Interrompe o tráfego de criptografia entre o repositório e outros componentes do servidor, além de interromper o suporte de conexões diretas dos clientes do Tableau.

Isso exclui o certificado e o arquivo-chave em uso.Se você estivesse usando um certificado personalizado (uma opção a partir da versão 2026.2.0)

A partir da versão 2026.2.0, se você estiver usando um certificado SSL personalizado e uma chave para comunicação de repositório criptografada, esse comando removerá o certificado personalizado e o arquivo de chave.Se quiser reativar o SSL do repositório, você precisará fornecer os arquivos novamente.

### Sinopse

`tsm security repository-ssl disable [global-options]`

## tsm security repository-ssl enable

Esse comando habilita a criptografia SSL para comunicações com o repositório PostgreSQL.O uso e o comportamento do comando dependem de qual versão do Tableau Server você tem.

### Versões até (e incluindo) a 2025.3.x

- Repositório local
    
    Quando o repositório for local, utilize este comando para habilitar a criptografia SSL e gerar automaticamente os arquivos `.crt` e `.key` do servidor, utilizados para o tráfego criptografado entre o repositório Postgres e outros componentes do servidor.
- Repositório externo
    
    Ao utilizar um repositório externo, o comando importa os arquivos `.crt` e `.key` do servidor, utilizados para criptografar o tráfego entre o repositório PostgreSQL externo e os componentes do Tableau Server.

Ao habilitá-lo, você tem a opção de habilitar o SSL por conexões diretas dos clientes do Tableau com o servidor.

### Versão 2026.2.0 ou posterior

Além da funcionalidade de comando descrita acima, a partir da versão 2026.2.0, você também tem a opção de especificar um certificado personalizado incluindo o caminho para um arquivo de certificado x509 codificado por PEM válido e um arquivo-chave.Se você usar um certificado personalizado, as opções do Repositório SSL não poderão ser alteradas na interface do usuário na Web do TSM.Consulte [Opções](#RepoEnable-Options) abaixo para obter detalhes sobre como configurar o Tableau para usar um certificado personalizado para SSL de repositório.

### Sinopse

`tsm security repository-ssl enable [options] [global options]`

### Opções

\-i, --internal-only

Opcional.Esta opção aplica-se apenas quando o repositório é local do Tableau Server.Essa opção não deve ser usada para Tableau Server configurado com Repositório Externo.

Ao definido como `--internal-only`, o Tableau Server usa o SSL entre o repositório e outros componentes do servidor. E é compatível com, mas não exige o SSL para conexões diretas por meio de usuários do **tableau** ou **readonly**.

Se essa opção não estiver definida, o Tableau Server exige o SSL para o tráfego entre o repositório e outros componentes do servidor, bem como para as conexões diretas dos clientes do Tableau (para conexões por meio de usuários do **tableau** ou **readonly**).

Ao especificar esta opção, também será necessário concluir as etapas descritas em [Configurar Postgres SSL para permitir conexões diretas de clientes](https://help.tableau.com/current/server-linux/pt-br/ssl_config_direct_cx.htm).

\-c, --certificate

Opcional.O comportamento desta opção muda dependendo da versão do Tableau Server que você tem:

- Versões 2021.4.0 a 2025.3.x - Essa opção é aplicável apenas ao Tableau Server configurado com Repositório externo e pode ser usada para habilitar ou desabilitar conexões SSL após a instalação.Essa opção permite habilitar o uso de conexões SSL/TSL entre o Tableau Server e o repositório externo.Ao usar essa opção, forneça o caminho completo para o arquivo de certificado SSL, incluindo o nome do arquivo para o Repositório externo.Esse arquivo é igual ao usado ao habilitar o repositório externo.
- Versões 2026.2.x e posteriores - Esta opção se aplica às instalações do Repositório Interno e Repositório Externo e pode ser usada após a instalação para habilitar ou desabilitar conexões SSL.Essa opção também pode ser usada para especificar um certificado personalizado quando você também inclui o caminho completo do arquivo de certificado SSL, incluindo o nome do arquivo, e usa a opção `--key-file` para especificar o arquivo de chave privada RSA ou DSA associado ao certificado.

\--key-file

Adicionado na versão 2026.2.0

Opcional.Especificar um arquivo-chave privado RSA ou DSA válido, com a extensão `.key`.Use isso junto com a opção `--certificate` para especificar um certificado SSL personalizado.

\--passphrase

Adicionado na versão 2026.2.0

Opcional.Os arquivos-chave podem ser protegidos por senha, se desejado.Certifique-se de que o algoritmo criptográfico em questão seja compatível com a versão do Tableau Server que você está executando.O Tableau Server usa OpenSSL para abrir arquivos de chave protegidos por senha.

\--chain-file

Adicionado na versão 2026.2.0

Opcional.Se aplicável, especifique o caminho apontando para um arquivo de cadeia de certificado válido que inclua o certificado do servidor seguido por seus certificados CA intermediários.

## tsm security repository-ssl get-certificate-file

Obtenha o arquivo de certificado público usado na comunicação SSL com o repositório do Tableau.O arquivo de certificado é distribuído automaticamente aos clientes internos do repositório no cluster do Tableau Server.Para habilitar a conexão de clientes remotos por SSL com o repositório, é necessário copiar o arquivo de certificado público de cada cliente.

A partir da versão 2026.2.0, esse comando também obtém o certificado público quando os certificados personalizados do repositório são habilitados.

Este comando funciona apenas para Tableau Server que usa um Repositório local e resultará em um erro quando o Tableau Server for configurado com um Repositório externo.

### Sinopse

`tsm security repository-ssl get-certificate-file [global-options]`

### Opções

\-f, --file

Obrigatório.

Caminho e nome de arquivo completos (com a extensão `.cert`) do local onde o arquivo de configuração deverá ser salvo.Se existir um arquivo duplicado, ele será substituído.

## tsm security repository-ssl list

Retorna a configuração do SSL do repositório existente (Postgres).

### Sinopse

`tsm security repository-ssl list [global-options]`

## tsm security rotate-coordination-service-secrets

**Versão:** adicionado na versão 2022.1.

Gera novos certificados, chaves e armazenamentos confiáveis usados pelo Serviço de Coordenação para conexões seguras.

### Sinopse

`tsm security rotate-coordination-service-secrets [options][global options]`

### Opções

\--coord-svc-restart-timeout <seconds>

Opcional.

Aguarde o número especificado de segundos para que o Serviço de Coordenação seja reiniciado.Padrão: 1200 (20 minutos).

\--ignore-prompt

Opcional.

Execute uma reinicialização (se necessário) sem avisar.

\--request-timeout <seconds>

Opcional.

Aguarde o número especificado de segundos para que o comando seja concluído.Padrão: 1800 (30 minutos).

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