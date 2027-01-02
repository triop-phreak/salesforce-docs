---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d95df5e2e4b3d1831092421b4ed80778f51c2c36a87e2f453d3777cb9c14ff32
title: Configurar o SMTP
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/config_smtp.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/config_smtp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: acfe76613b5132b5c504307cd239eb5520481d3945c92464458baadfc5048d93
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[Pular para o conteúdo principal](#main-content)

# Configurar o SMTP

O Tableau Server pode enviar e-mail aos administradores do servidor sobre falhas no sistema e aos usuários do servidor sobre exibições em que estão inscritos e alertas. No entanto, primeiro é necessário configurar o servidor SMTP que o Tableau Server usa para enviar e-mail. Após configurar o SMTP, conclua as etapas para configurar notificações ([Configurar notificação de evento do servidor](https://help.tableau.com/current/server-linux/pt-br/email.htm)). Em seguida, ao iniciar ou reiniciar o servidor, ele acionará uma notificação de e-mail, o que confirma que as notificações foram configuradas corretamente.

Configurar o SMTP requer reiniciar os serviços do Tableau Server.

## SMTP seguro

Para habilitar e configurar TLS para SMTP, você deve usar a CLI do TSM, conforme descrito neste tópico. O Tableau Server só é compatível com STARTTLS (TLS oportunista ou explícito).

Se a sua organização não usar certificados públicos para verificar conexões TLS, você poderá carregar um certificado privado ao Tableau Server para verificar conexões confiáveis. Para obter mais informações, consulte o comando [tsm security custom-cert add](https://help.tableau.com/current/server-linux/pt-br/cli_security_tsm.htm#custom-cert-add).

Você também pode configurar o SMTP TLS para criptografia, somente desabilitando o processo de validação de certificado. Para obter mais informações, consulte a seção, _Referência do arquivo de configuração_, na guia _Usar o CLI do TSM_ abaixo.

1. Abra o TSM em um navegador:
    
    https://<tsm-computer-name>:8850. Para obter mais informações, consulte [Fazer logon na interface do usuário na Web do Tableau Services Manager](https://help.tableau.com/current/server-linux/pt-br/sign_in_tsm.htm).
2. Clique em Notificações na guia Configuração e clique em Servidor de e-mail.
3. Insira as informações de configuração do SMTP da sua empresa:
4. Clique em Salvar alterações pendentes após ter inserido as informações de configuração.
5. Clique em Alterações pendentes na parte superior da página:
    
    ![Barra de ferramentas do Tableau Server Manager indicando que há alterações pendentes.](/tableau/current/pt-br/server-linux/pt-br/Img/tsm-ui-pending-changes-btn.png)
6. Clique em Aplicar alterações e reiniciar.
7. Execute o `tsm email test-smtp-connection` para exibir e verificar a configuração da conexão. Consulte [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/pt-br/cli_email.htm#tsm).

Para a configuração inicial do SMTP, recomendamos o uso do modelo de arquivo de configuração abaixo para criar o arquivo json. Além disso, é possível definir qualquer chave de configuração única listada abaixo com a sintaxe descrita em [tsm configuration set](https://help.tableau.com/current/server-linux/pt-br/cli_configuration_tsm.htm#TSMSet).

1. Copie o modelo json abaixo em um arquivo.
    
    **Importante**: o modelo abaixo inclui opções comuns para a maioria das implantações. Depois de copiar o modelo para um arquivo de texto, você deve editar os valores de opção dos requisitos do servidor SMTP. Talvez seja necessário remover ou adicionar opções. Consulte a seção de referência a seguir para obter mais informações sobre as opções principais do SMTP compatíveis.
    
    {
    "configKeys": {
    	"svcmonitor.notification.smtp.server": "_SMTP server host name_",
    	"svcmonitor.notification.smtp.send\_account": "_SMTP user name_",
    	"svcmonitor.notification.smtp.port": 443,
    	"svcmonitor.notification.smtp.password": "_SMTP user account password_",
    	"svcmonitor.notification.smtp.ssl\_enabled": true,
    	"svcmonitor.notification.smtp.from\_address": "_From email address_",
    	"svcmonitor.notification.smtp.target\_addresses": "_To email address1,address2_",
    	"svcmonitor.notification.smtp.canonical\_url": "_Tableau Server URL_"
    	}
    }
2. Execute `tsm settings import -f file.json` para passar o arquivo json com os valores adequados ao Tableau Services Manager e configurar o Tableau Server para SMTP. O Tableau Services Manager validará os valores da entidade.
3. Execute o comando `tsm pending-changes apply` para aplicar as alterações. Consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm#pending-changes-apply).
4. Execute o `tsm email test-smtp-connection` para exibir e verificar a configuração da conexão. Consulte [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/pt-br/cli_email.htm#tsm).

### Referência de configuração de CLI do SMTP

Esta tabela lista todas as opções que podem ser usadas para configurar o SMTP com CLI do TSM.

<table style="width: 100%;" class="simple-table"><thead><tr><th>Opção</th><th>Descrição</th></tr></thead><tbody><tr><td><code>svcmonitor.notification.smtp.server</code></td><td>Endereço do servidor SMTP.<p>Exemplo:</p><p><code>"svcmonitor.notification.smtp.server": "mail.example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.send_account</code></td><td>Nome de usuário da conta SMTP.</td></tr><tr><td><code>svcmonitor.notification.smtp.port</code></td><td>Número de porta do servidor SMTP. O padrão é 25.</td></tr><tr><td><code>svcmonitor.notification.smtp.password</code></td><td>Senha da conta do servidor SMTP.<p>Exemplo:</p><p><code>"svcmonitor.notification.smtp.password":"password"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_enabled</code></td><td>Especifica se a conexão com o servidor SMTP é criptografada. O valor padrão é false.</td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_required</code></td><td><p>Se habilitado, o Tableau Server se recusará a se conectar a servidores SMTP sem usar TLS. A opção <code>svcmonitor.notification.smtp.ssl_enabled</code> também deve ser definida como true.</p><p>O valor padrão é false.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_check_server_identity</code></td><td><p>Se definido como true, o Tableau Server verificará a identidade do servidor SMTP, conforme especificado por <a href="http://www.ietf.org/rfc/rfc2595.txt" target="_blank">RFC 2595</a>. Essas verificações adicionais com base no conteúdo do certificado do servidor destinam-se a evitar ataques man-in-the-middle.</p><p>O valor padrão é false.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_trust_all_hosts
						</code></td><td><p>Ao usar TLS, há certificados de confiança de todos os servidores de e-mail, ignorando a validade da cadeia de confiança do certificado. Ao definir essa chave como true, o TLS será usado somente para criptografar o tráfego para o host SMTP.</p><p>O valor padrão é false.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_ciphers
						</code></td><td><p>Os conjuntos padrão e com suporte de pacotes de codificação são definidos pela versão do JDK instalada com o Tableau Server. Consulte a seção a seguir, <a href="#TLS_ciphers" class="xref">Criptografias do TLS</a>, para obter uma lista de criptografias compatíveis e padrão.</p><p>Para atualizar os pacotes de criptografia usados pelo Tableau Server para conexões SMTP TLS, insira uma lista de pacotes de criptografia separados por espaço em branco para esse valor. Por exemplo, <code>"TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256 TLS_DHE_DSS_WITH_AES_128_GCM_SHA256 TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384"</code>.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.ssl_versions
						</code></td><td><p>As versões padrão do TLS permitidas nesta versão do Tableau Server são TLSv1, TLSv1.1, TLSv1.2 e TLSv1.3.</p><p>O suporte à versão TLS é definido pela versão do JDK instalada com o Tableau Server.</p><p>As versões com suporte do TLS são <code>SSLv2Hello, SSLv3, TLSv1, TLSv1.1, TLSv1.2, TLSv1.3</code>.</p><p>Para atualizar as versões usadas pelo Tableau Server para conexões SMTP TLS, insira uma lista de versões separadas por espaço em branco para esse valor. Por exemplo, <code>"TLSv1.2 TLSv1.3"</code>.</p></td></tr><tr><td><code>svcmonitor.notification.smtp.from_address</code></td><td>O endereço de e-mail que enviará uma notificação se houver falha do sistema. O endereço de e-mail deve ter uma sintaxe válida (por exemplo, ITalerts@bigco.com ou noreply@mycompany), mas não precisa ser uma conta de e-mail real no Tableau Server. (No entanto, alguns servidores SMTP talvez precisem de uma conta de e-mail real.)<p class="note"><strong>Observação:</strong> é possível substituir o endereço de e-mail em todo o sistema site por site. Para obter mais informações, consulte <a href="https://help.tableau.com/current/server-linux/pt-br/sites.htm" class="xref">O que é um site</a>.</p><p>Exemplo:</p><p><code>"svcmonitor.notification.smtp.from_address": "donot-reply@example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.target_addresses</code></td><td>Endereço de e-mail para receber notificações. Se as notificações de e-mail estiverem habilitados, será necessário incluir pelo menos um endereço. Separe vários endereços por vírgulas.<p>Exemplo:</p><p><code>"svcmonitor.notification.smtp.target_addresses": "iluvdata@example.com"</code></p></td></tr><tr><td><code>svcmonitor.notification.smtp.canonical_url</code></td><td>URL do Tableau Server. Insira <code>http://</code> ou <code> https://</code>, seguido do nome ou endereço IP do Tableau Server. Usada no rodapé do e-mail de assinatura.<p>Exemplo:</p><p><code>"svcmonitor.notification.smtp.canonical_url": "http://myserver.example.com"</code></p></td></tr></tbody></table>

### Criptografias do TLS

Veja a seguir uma lista de criptografias do TLS compatíveis com o JDK incluído no Tableau Server. Nesta versão do Tableau Server, todas essas criptografias são habilitadas por padrão. Você pode especificar uma lista personalizada de criptografias para o seu SMTP, ao inserir uma lista separada por espaço em branco com a opção, `svcmonitor.notification.smtp.ssl_ciphers`, conforme descrito na tabela acima.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>TLS_RSA_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_ECDH_RSA_WITH_AES_256_GCM_SHA384</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_ECDH_RSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_ECDH_RSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA</p></td><td><p>TLS_RSA_WITH_AES_256_CBC_SHA256</p></td></tr><tr><td><p>TLS_RSA_WITH_AES_128_GCM_SHA256</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA384</p></td></tr><tr><td>TLS_ECDH_RSA_WITH_AES_128_CBC_SHA256</td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_DHE_DSS_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_RSA_WITH_AES_128_CBC_SHA256</p></td><td>TLS_DHE_RSA_WITH_AES_256_CBC_SHA256</td></tr><tr><td><p>TLS_RSA_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_EMPTY_RENEGOTIATION_INFO_SCSV</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA</p></td><td><p>TLS_DHE_DSS_WITH_AES_256_CBC_SHA256</p></td></tr><tr><td><p>TLS_RSA_WITH_AES_256_CBC_SHA</p></td><td><p>TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256</p></td></tr><tr><td><p>TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256</p></td><td><p>TLS_DHE_RSA_WITH_AES_256_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_DSS_WITH_AES_128_GCM_SHA256</p></td><td><p>TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td><p>TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384</p></td><td><p>TLS_ECDH_RSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td><p>TLS_DHE_RSA_WITH_AES_256_GCM_SHA384</p></td><td><p>TLS_DHE_RSA_WITH_AES_128_CBC_SHA</p></td></tr><tr><td>TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256</td><td>TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA</td></tr><tr><td>TLS_DHE_RSA_WITH_AES_128_GCM_SHA256</td><td><p>TLS_ECDH_ECDSA_WITH_AES_128_GCM_SHA256</p></td></tr><tr><td>TLS_ECDH_RSA_WITH_AES_256_CBC_SHA</td><td><p>TLS_DHE_DSS_WITH_AES_128_CBC_SHA</p></td></tr><tr><td>TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA</td><td><p>TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384</p></td></tr><tr><td>TLS_RSA_WITH_AES_128_CBC_SHA</td><td>TLS_ECDH_ECDSA_WITH_AES_256_GCM_SHA384</td></tr><tr><td>TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384</td><td>TLS_AES_256_GCM_SHA384</td></tr><tr><td>TLS_AES_128_GCM_SHA256</td><td>&nbsp;</td></tr></tbody></table>

## Outros artigos nesta seção