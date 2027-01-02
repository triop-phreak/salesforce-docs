---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7beeca0e2933de0eb9bcf6d4c14bccb0e01e8af523a1b78d4ed8478b64af2915
title: Configurar autenticação do SSL mútuo
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/ssl_config_mutual.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/ssl_config_mutual.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4d61725fe6fe652082ffa1e87bddd8098a5cc9a6b52755c0d35a0ef5268d681
description: Configure mutual SSL authentication from Tableau clients to Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Configurar autenticação do SSL mútuo

Usando o SSL mútuo, é possível fornecer uma experiência de acesso direto ao Tableau Server a usuários do Tableau Mobile e a outros clientes aprovados do Tableau Desktop.Com o SSL mútuo, quando um cliente com um certificado SSL válido conecta-se ao Tableau Server, o Tableau Server confirma a existência do certificado do cliente e autentica o usuário, com base no nome de usuário no certificado.Se o cliente não tiver um certificado SSL válido, o Tableau Server poderá recusar a conexão.

Você também pode configurar o Tableau Server para retornar à autenticação de nome de usuário/senha se houver falha no SSL mútuo.Além disso, um usuário poderá fazer logon usando a API REST com um nome de usuário e senha (se existir), se a autenticação de fallback estiver configurada ou não.

## Limites de tempo da sessão de autenticação do usuário

Quando os usuários fazem logon com SSL mútuo, a sessão de autenticação é regida pelo mesmo método da configuração da sessão de autenticação global do Tableau Server.

Para clientes que se conectam ao Tableau Server usando um navegador da Web, a configuração da sessão de autenticação global é descrita na _Lista de verificação do reforço de segurança_, consulte [9.Verificar a configuração de tempo da sessão](https://help.tableau.com/current/server-linux/pt-br/security_harden.htm#9.).

As sessões para clientes conectados (Tableau Desktop, Tableau Mobile, Tableau Prep Builder e Bridge) usam tokens OAuth para manter os usuários conectados por meio do restabelecimento de uma sessão.Por padrão, todos os tokens de cliente OAuth são redefinidos após um ano.Um token de cliente expira quando não é usado em 14 dias.Você pode alterar esses valores ao definir as opções `refresh_token.absolute_expiry_in_seconds` e `refresh_token.idle_expiry_in_seconds`.Consulte [Opções do tsm configuration set](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm).

## Uso de certificados

Antes de habilitar e configurar o SSL mútuo, você deve configurar o SSL externo.O SSL externo autentica o Tableau Server ao cliente e criptografa a sessão usando o certificado e a chave, necessários quando você configura o SSL externo.

Para SSL mútuo, é necessário um arquivo de certificado adicional.O arquivo é uma concatenação de arquivos de certificação CA.O tipo de arquivo deve ser `.crt`.Uma "CA" é uma _autoridade de certificação_ que emite certificados aos computadores clientes que se conectarão ao Tableau Server.A ação de upload do arquivo de certificado CA estabelece uma confiança, que permite ao Tableau Server autenticar os certificados individuais que são apresentados pelos computadores clientes.

Como parte do seu plano de recuperação de desastres, recomendamos manter um backup dos arquivos de certificado e revogação (se aplicável) em um local seguro fora do Tableau Server.Os arquivos de certificado e revogação que você adiciona ao Tableau Server serão armazenados e distribuídos a outros nós pelo Serviço de arquivos do cliente.No entanto, os arquivos não são armazenados em um formato recuperável.Consulte [Serviço de arquivo do cliente do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_process_cfs.htm).

**Chave RSA e tamanhos de curva ECDSA**

O certificado CA usado para SSL mútuo deve ter uma força de chave RSA de 2048 ou um tamanho de curva ECDSA de 256.

Você pode configurar o Tableau Server para aceitar os tamanhos menos seguros definindo as respectivas chaves de configuração:

- ssl.client\_certificate\_login.min\_allowed.rsa\_key\_size
- ssl.client\_certificate\_login.min\_allowed.elliptic\_curve\_size

Consulte [Opções do tsm configuration set](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm).

### Requisitos do certificado do cliente

Os usuários que se autenticam no Tableau Server com SSL mútuo devem apresentar um certificado de cliente que atenda aos requisitos mínimos de segurança.

**Algoritmo de assinatura**

Os certificados do cliente devem usar o algoritmo de assinatura SHA-256 ou maior.

O Tableau Server configurado para autenticação SSL mútua bloqueará a autenticação de usuários com certificados de clientes que usam o algoritmo de assinatura SHA-1.

Os usuários que tentarem fazer logon com certificados de cliente SHA-1 encontram um erro "Não foi possível entrar" e o seguinte erro será visível nos registros do VizPortal:

`Unsupported client certificate signature detected: [certificate Signature Algorithm name]`

Você pode configurar o Tableau Server para aceitar o algoritmo de assinatura SHA-1 menos seguro definindo a opção de configuração tsm [ssl.client\_certificate\_login.blocklisted\_signature\_algorithms](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm#ssl.clie).

**Chave RSA e tamanhos de curva ECDSA**

O certificado do Cliente usado para SSL mútuo deve ter uma força de chave RSA de 2048 ou um tamanho de curva ECDSA de 256.

O Tableau Server falhará nas solicitações de autenticação mútua dos certificados do cliente que não atendam a esses requisitos.Você pode configurar o Tableau Server para aceitar os tamanhos menos seguros definindo as respectivas chaves de configuração:

- ssl.client\_certificate\_login.min\_allowed.rsa\_key\_size
- ssl.client\_certificate\_login.min\_allowed.elliptic\_curve\_size

Consulte [Opções do tsm configuration set](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm).

1. [Configurar o SSL para tráfego de HTTP externo e do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/ssl_config.htm).
2. Abra o TSM em um navegador:
    
    https://<tsm-computer-name>:8850.Para obter mais informações, consulte [Fazer logon na interface do usuário na Web do Tableau Services Manager](https://help.tableau.com/current/server-linux/pt-br/sign_in_tsm.htm).
3. Na guia Configuração, selecione Identidade e acesso do usuário > Método de autenticação.
4. Em Método de autenticação, selecione SSL mútuo no menu suspenso.
5. Em SSL Mútuo, selecione Usar SSL mútuo e entrar automaticamente com os certificados do cliente.
6. Clique em Selecionar arquivo e faça upload do arquivo de certificado de autoridade de certificação (CA) no servidor.
    
    O arquivo (.crt) é um arquivo completo que inclui certificados de CAs que são usados para autenticação do cliente.O arquivo que você carrega deve ser uma concatenação dos vários arquivos de certificado codificados pelo PEM, por ordem de preferência.
7. Insira as informações de configuração SSL restantes da sua empresa.
    
    **Formato do nome de usuário**: quando o Tableau Server estiver configurado para SSL mútuo, o servidor vai obter o nome de usuário do certificado do cliente, para que possa estabelecer um logon direto para o usuário cliente.O nome usado pelo Tableau Server dependerá de como o Tableau Server é configurado para a autenticação do usuário:
    
    - Autenticação local—O Tableau Server usa UPN (User Principal Name) do certificado.
    - Active Directory (AD) — O Tableau Server usa LDAP (Lightweight Directory Access Protocol) para obter o nome do usuário.
    
    Como alternativa, você pode definir o Tableau Server para usar o CN (Common Name) do certificado do cliente.
    
    ![Captura de tela de configuração de autenticação de SSL mútuo](/tableau/current/pt-br/server-linux/pt-br/Img/tsm-ui-mutualssl.png)
8. Clique em Salvar alterações pendentes após ter inserido as informações de configuração.
9. Clique em Alterações pendentes na parte superior da página:
    
    ![Barra de ferramentas do Tableau Server Manager indicando que há alterações pendentes.](/tableau/current/pt-br/server-linux/pt-br/Img/tsm-ui-pending-changes-btn.png)
10. Clique em Aplicar alterações e reiniciar.

### Etapas 1: exigir o SSL para comunicação de servidor externa

Para configurar o Tableau Server para usar o SSL para comunicação externa entre o Tableau Server e os clientes da Web, execute o comando `external-ssl enable` da forma a seguir, ao fornecer os nomes para os arquivos de certificado .crt e.key do servidor:

`tsm security external-ssl enable --cert-file <file.crt> --key-file <file.key>`

- Para `--cert-file` e `--key-file`, especifique o nome de arquivo e a localização onde os arquivos de chave (.key) e de certificado SSL (.crt) emitidos pela CA do servidor foram salvos.
- O comando acima pressupõe que o logon foi feito com um usuário que tem a função de site Administrador de servidor no Tableau Server.Em vez disso, use os parâmetros `-u` e `-p` para especificar um usuário administrador e uma senha.
- Se o arquivo de chave de certificado exigir uma frase secreta, inclua o parâmetro `--passphrase` e o valor.

### Etapa 2: configurar e habilitar SSL mútuo

Adicione a autenticação mútua entre o servidor e cada cliente, além de permitir que usuários clientes do Tableau sejam autenticados diretamente depois de fornecerem suas credenciais pela primeira vez.

1. Execute o seguinte comando:
    
    `tsm authentication mutual-ssl configure --ca-cert <certificate-file.crt>`
    
    Para `--ca-cert`, especifique a localização e o nome do arquivo do arquivo de certificado da lista de revogação.
    
    O arquivo (.crt) é um arquivo completo que inclui certificados de CAs que são usados para autenticação do cliente.O arquivo que você carrega deve ser uma concatenação dos vários arquivos de certificado codificados pelo PEM, por ordem de preferência.
2. Execute os comandos a seguir para habilitar SSL mútuo e aplicar as alterações:
    
    `tsm authentication mutual-ssl enable`
    
    `tsm pending-changes apply`
    
    Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm#pending-changes-apply).

### Opções adicionais para SSL mútuo

É possível usar `mutual-ssl configure` para configurar o Tableau Server para suportar as opções a seguir.

Para obter mais informações, consulte [tsm authentication mutual-ssl <commands>](https://help.tableau.com/current/server-linux/pt-br/cli_authentication_tsm.htm#TSMMutualSSL).

#### Autenticação de fallback

Quando o Tableau Server for configurado para SSL mútuo, a autenticação é automática e os clientes devem ter um certificado válido.É possível configurar o Tableau Server para permitir uma opção de fallback, aceitar a autenticação do nome de usuário e da senha.

`tsm authentication mutual-ssl configure -fb true`

O Tableau Server aceita autenticação com nome de usuário e senha de clientes REST API, mesmo que a opção acima esteja definida como `false`.

#### Mapeamento de nome de usuário

Quando o Tableau Server está configurado para SSL mútuo, o servidor autenticará o usuário diretamente ao obter o nome de usuário do certificado de cliente.O nome que o Tableau Server usa depende de como o servidor é configurado para a autenticação do usuário:

- **Autenticação local**: usa o UPN (User Principal Name; Nome de usuário principal) do certificado.
- **Active Directory (AD)**: usa o LDAP (Lightweight Directory Access Protocol; Protocolo leve de acesso ao diretório) para obter o nome de usuário.

É possível substituir um destes padrões para definir que o Tableau Server use o nome comum.

`tsm authentication mutual-ssl configure -m cn`

Para obter mais informações, consulte [Mapeamento de um certificado de cliente para um usuário durante a autenticação mútua](https://help.tableau.com/current/server-linux/pt-br/ssl_mutual_mapping_username.htm)

#### Lista de revogação de certificados (CRL)

Pode ser preciso especificar uma CRL se suspeitar que uma chave privada foi comprometida ou se uma autoridade de certificação (CA) não emitiu um certificado corretamente.

`tsm authentication mutual-ssl configure -rf <revoke-file.pem>`