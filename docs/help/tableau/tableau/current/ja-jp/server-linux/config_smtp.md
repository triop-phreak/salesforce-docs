---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: adba8411108e72f304b434d702e616baa061b996528d8b183a1865117d3f2240
title: SMTP セットアップの構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/config_smtp.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/config_smtp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 968fb37de90cd55bd09bed1ff72b9b2b9d7c86007f21fe42b7fe905c1b2ad026
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[メイン コンテンツに進む](#main-content)

# SMTP セットアップの構成

Tableau Server は、システム障害についてサーバー管理者にメールを送信し、サブスクライブしたビューおよびデータ主導アラートについてサーバー ユーザーにメールを送信することができます。ただし、最初に Tableau Server がメールの送信に使用する SMTP サーバーを設定する必要があります。SMTP を構成した後は手順を完了して通知を構成しますが ([サーバー イベント通知の構成](https://help.tableau.com/current/server-linux/ja-jp/email.htm))、その後サーバーを起動または再起動するとメール通知が起動し、これで通知が正しく設定されたことが確認されます。

SMTP の構成には Tableau Server サービスの再起動が必要です。

## セキュア SMTP

SMTP で TLS を有効にして構成するには、このトピックの説明に従って TSM CLI を使用する必要があります。Tableau Server では、STARTTLS (便宜的または明示的な TLS) のみがサポートされています。

組織が TLS 接続の検証にパブリック証明書を使用しない場合は、プライベート証明書を Tableau Server にアップロードして信頼できる接続を検証することができます。詳細については、[tsm security custom-cert add](https://help.tableau.com/current/server-linux/ja-jp/cli_security_tsm.htm#custom-cert-add) コマンドを参照してください。

また、証明書の検証プロセスを無効にすることによってのみ、SMTP TLS で暗号化を構成することもできます。詳細については、 下記の「_TSM CLI の使用_」タブの「_構成ファイルリファレンス_」セクションを参照してください。

1. ブラウザーで TSM を開きます。
    
    https://<tsm-computer-name>:8850詳細については、「[Tableau サービス マネージャーの Web UI へのサインイン](https://help.tableau.com/current/server-linux/ja-jp/sign_in_tsm.htm)」を参照してください。
2. \[構成\] タブで \[通知\] をクリックし、\[メール サーバー\] をクリックします。
3. 自分の組織の SMTP 構成情報を次のように入力します。
4. 構成情報を入力したら、\[保留中の変更を保存\] をクリックします。
5. ページ上部の \[変更を保留中\] をクリックします。
    
    ![保留中の変更があることを示す Tableau Server Manager ツールバー。](/tableau/current/ja-jp/server-linux/ja-jp/Img/tsm-ui-pending-changes-btn.png)
6. \[変更を適用して再起動\] をクリックします。
7. `tsm email test-smtp-connection` を実行し、接続構成を表示して検証します。[tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/ja-jp/cli_email.htm#tsm) を参照してください。

SMTP の初期の構成では、次の構成ファイル テンプレートを使用して json ファイルを作成することをお勧めします。また、[tsm configuration set](https://help.tableau.com/current/server-linux/ja-jp/cli_configuration_tsm.htm#TSMSet) で説明されている構文と共に以下の単一構成キーを設定することもできます。

1. 以下の json テンプレートをファイルにコピーします。
    
    **重要**: 以下のテンプレートには、ほとんどの展開に共通するオプションが含まれています。テンプレートをテキスト ファイルにコピーした後、SMTP サーバー要件のオプション値を編集する必要があります。オプションの削除や追加が必要になる場合があります。サポートされているすべての SMTP キー オプションの詳細については、後続のリファレンス セクションを参照してください。
    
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
2. `tsm settings import -f file.json` を実行し、適切な値を指定した json ファイルを Tableau サービス マネージャーに渡して Tableau Server の SMTP を構成します。Tableau サービス マネージャーによってエンティティの値が検証されます。
3. `tsm pending-changes apply` コマンドを実行して変更を適用します。[tsm pending-changes apply](https://help.tableau.com/current/server-linux/ja-jp/cli_pending-changes.htm#pending-changes-apply) を参照してください。
4. `tsm email test-smtp-connection` を実行し、接続構成を表示して検証します。[tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/ja-jp/cli_email.htm#tsm) を参照してください。

### SMTP CLI 構成リファレンス

次の表は、TSM の CLI で SMTP を構成する際に使用できるすべてのオプションをリストしたものです。

<table style="width: 100%;" class="simple-table">
                    <thead>
                        <tr>
                            <th>オプション</th>
                            <th>説明</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><code>svcmonitor.notification.smtp.server</code>
                            </td>
                            <td>SMTP サーバーのアドレス。<p>例:</p><p><code>"svcmonitor.notification.smtp.server": "mail.example.com"</code></p></td>
                        </tr>
                        <tr>
                            <td><code>svcmonitor.notification.smtp.send_account</code>
                            </td>
                            <td>SMTP アカウントのユーザー名。</td>
                        </tr>
                        <tr>
                            <td><code>svcmonitor.notification.smtp.port</code>
                            </td>
                            <td>SMTP&nbsp;サーバーのポート番号。既定は 25 です。</td>
                        </tr>
                        <tr>
                            <td><code>svcmonitor.notification.smtp.password</code>
                            </td>
                            <td>SMTP サーバー アカウントのパスワード。<p>例:</p><p><code>"svcmonitor.notification.smtp.password":"password"</code></p></td>
                        </tr>
                        <tr>
                            <td><code>svcmonitor.notification.smtp.ssl_enabled</code>
                            </td>
                            <td>SMTP サーバーへの接続が暗号化されるかどうかを指定します。既定は false です。</td>
                        </tr>
                        <tr>
                            <td><code>svcmonitor.notification.smtp.ssl_required</code>
                            </td>
                            <td>
                                <p>有効にすると、Tableau Server は TLS を使用しない SMTP サーバーへの接続を拒否します。<code>svcmonitor.notification.smtp.ssl_enabled</code>オプションも true に設定する必要があります。</p>
                                <p>既定は false です。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>svcmonitor.notification.smtp.ssl_check_server_identity</code>
                            </td>
                            <td>
                                <p>true に設定すると、Tableau Server は <a href="http://www.ietf.org/rfc/rfc2595.txt" target="_blank">RFC 2595</a> で指定されている SMTP サーバー ID を確認します。サーバーの証明書の内容に基づきこの追加確認を行うのは、中間者攻撃を防ぐことが目的です。</p>
                                <p>既定は false です。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>svcmonitor.notification.smtp.ssl_trust_all_hosts
						</code>
                            </td>
                            <td>
                                <p>TLS を使用する場合、すべてのメール サーバーからの証明書を信頼し、証明書の信頼チェーンの有効性を無視します。このキーを true に設定すると、TLS は SMTP ホストへのトラフィックの暗号化にのみ使用されます。</p>
                                <p>既定は false です。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>svcmonitor.notification.smtp.ssl_ciphers
						</code>
                            </td>
                            <td>
                                <p>暗号スイートの既定とサポート対象のセットは、Tableau Server でインストールされている JDK のバージョンによって定義されます。サポート対象の暗号と既定の暗号のリストについては、以下の<a href="#TLS_ciphers" class="xref">TLS 暗号</a>セクションを参照してください。</p>
                                <p>Tableau Server が SMTP TLS 接続に使用する暗号スイートを更新するには、この値に暗号スイートを空白で区切ったリストを入力します。たとえば、<code>"TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256 TLS_DHE_DSS_WITH_AES_128_GCM_SHA256 TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384"</code> のように使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>svcmonitor.notification.smtp.ssl_versions
						</code>
                            </td>
                            <td>
                                <p>このバージョンの Tableau Server で有効な既定の TLS バージョンは TLSv1、TLSv1.1、TLSv1.2、TLSv1.3 です。</p>
                                <p>TLS バージョンのサポートは、Tableau Server でインストールされている JDK のバージョンによって定義されます。</p>
                                <p>サポートされている TLS のバージョンは <code>SSLv2Hello, SSLv3, TLSv1, TLSv1.1, TLSv1.2, TLSv1.3</code> です。</p>
                                <p>Tableau Server が SMTP TLS 接続に使用するバージョンを更新するには、この値にバージョンを空白で区切ったリストを入力します。たとえば、<code>"TLSv1.2 TLSv1.3"</code> のように使用します。</p>
                            </td>
                        </tr>
                        <tr>
                            <td><code>svcmonitor.notification.smtp.from_address</code>
                            </td>
                            <td>システム障害が発生した場合に通知を送信する電子メール アドレス。電子メール アドレスは有効な構文 (ITalerts@bigco.com や noreply@mycompany など) でなければなりませんが、Tableau Server 上の実際のメール アカウントである必要はありません。(一部の SMTP サーバーでは、実際のメール アカウントが必要となる場合があります)。<p class="note"><strong>注</strong>: サイトごとにシステム全体のメール アドレスを上書きできます。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/sites.htm" class="xref">サイトとは</a>を参照してください。</p><p>例:</p><p><code>"svcmonitor.notification.smtp.from_address": "donot-reply@example.com"</code></p></td>
                        </tr>
                        <tr>
                            <td><code>svcmonitor.notification.smtp.target_addresses</code>
                            </td>
                            <td>通知を受信する電子メール アドレス。メール通知が有効化されている場合、1 つ以上のアドレスを含める必要があります。複数のアドレスはコンマで区切ります。<p>例:</p><p><code>"svcmonitor.notification.smtp.target_addresses": "iluvdata@example.com"</code></p></td>
                        </tr>
                        <tr>
                            <td><code>svcmonitor.notification.smtp.canonical_url</code>
                            </td>
                            <td>Tableau Server の URL。<code>http://</code> または <code> https://</code> を入力してから Tableau Server の名前または IP アドレスを入力します。サブスクリプション メールのフッターで使用します。<p>例:</p><p><code>"svcmonitor.notification.smtp.canonical_url": "http://myserver.example.com"</code></p></td>
                        </tr>
                    </tbody>
                </table>

### TLS 暗号

以下は、Tableau Server に含まれる JDK でサポートされている TLS 暗号のリストです。このバージョンの Tableau Server では、これらの暗号はすべて既定で有効になっています。上記の表の説明に従い、`svcmonitor.notification.smtp.ssl_ciphers` オプションを空白で区切ったリストを入力することで、SMTP 構成の暗号のカスタム リストを指定することができます。

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 50%;">
                    <col style="width: 50%;">
                    </colgroup><tbody>
                        <tr>
                            <td>
                                <p>TLS_RSA_WITH_AES_128_CBC_SHA256</p>
                            </td>
                            <td>
                                <p>TLS_ECDH_RSA_WITH_AES_256_GCM_SHA384</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>TLS_DHE_DSS_WITH_AES_256_GCM_SHA384</p>
                            </td>
                            <td>
                                <p>TLS_ECDH_RSA_WITH_AES_128_GCM_SHA256</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>TLS_ECDH_RSA_WITH_AES_256_CBC_SHA384</p>
                            </td>
                            <td>
                                <p>TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA</p>
                            </td>
                            <td>
                                <p>TLS_RSA_WITH_AES_256_CBC_SHA256</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>TLS_RSA_WITH_AES_128_GCM_SHA256</p>
                            </td>
                            <td>
                                <p>TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA384</p>
                            </td>
                        </tr>
                        <tr>
                            <td>TLS_ECDH_RSA_WITH_AES_128_CBC_SHA256</td>
                            <td>
                                <p>TLS_ECDHE_ECDSA_WITH_AES_128_GCM_SHA256</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>TLS_DHE_DSS_WITH_AES_128_CBC_SHA256</p>
                            </td>
                            <td>
                                <p>TLS_DHE_DSS_WITH_AES_256_CBC_SHA</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>TLS_DHE_RSA_WITH_AES_128_CBC_SHA256</p>
                            </td>
                            <td>TLS_DHE_RSA_WITH_AES_256_CBC_SHA256</td>
                        </tr>
                        <tr>
                            <td>
                                <p>TLS_RSA_WITH_AES_256_GCM_SHA384</p>
                            </td>
                            <td>
                                <p>TLS_EMPTY_RENEGOTIATION_INFO_SCSV</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA384</p>
                            </td>
                            <td>
                                <p>TLS_ECDHE_ECDSA_WITH_AES_256_CBC_SHA</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA</p>
                            </td>
                            <td>
                                <p>TLS_DHE_DSS_WITH_AES_256_CBC_SHA256</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>TLS_RSA_WITH_AES_256_CBC_SHA</p>
                            </td>
                            <td>
                                <p>TLS_ECDHE_ECDSA_WITH_AES_128_CBC_SHA256</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>TLS_ECDH_ECDSA_WITH_AES_128_CBC_SHA256</p>
                            </td>
                            <td>
                                <p>TLS_DHE_RSA_WITH_AES_256_CBC_SHA</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>TLS_DHE_DSS_WITH_AES_128_GCM_SHA256</p>
                            </td>
                            <td>
                                <p>TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA384</p>
                            </td>
                            <td>
                                <p>TLS_ECDH_RSA_WITH_AES_128_CBC_SHA</p>
                            </td>
                        </tr>
                        <tr>
                            <td>
                                <p>TLS_DHE_RSA_WITH_AES_256_GCM_SHA384</p>
                            </td>
                            <td>
                                <p>TLS_DHE_RSA_WITH_AES_128_CBC_SHA</p>
                            </td>
                        </tr>
                        <tr>
                            <td>TLS_ECDHE_RSA_WITH_AES_128_CBC_SHA256</td>
                            <td>TLS_ECDHE_RSA_WITH_AES_256_CBC_SHA</td>
                        </tr>
                        <tr>
                            <td>TLS_DHE_RSA_WITH_AES_128_GCM_SHA256</td>
                            <td>
                                <p>TLS_ECDH_ECDSA_WITH_AES_128_GCM_SHA256</p>
                            </td>
                        </tr>
                        <tr>
                            <td>TLS_ECDH_RSA_WITH_AES_256_CBC_SHA</td>
                            <td>
                                <p>TLS_DHE_DSS_WITH_AES_128_CBC_SHA</p>
                            </td>
                        </tr>
                        <tr>
                            <td>TLS_ECDH_ECDSA_WITH_AES_256_CBC_SHA</td>
                            <td>
                                <p>TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384</p>
                            </td>
                        </tr>
                        <tr>
                            <td>TLS_RSA_WITH_AES_128_CBC_SHA</td>
                            <td>TLS_ECDH_ECDSA_WITH_AES_256_GCM_SHA384</td>
                        </tr>
                        <tr>
                            <td>TLS_ECDHE_ECDSA_WITH_AES_256_GCM_SHA384</td>
                            <td>TLS_AES_256_GCM_SHA384</td>
                        </tr>
                        <tr>
                            <td>TLS_AES_128_GCM_SHA256</td>
                            <td>&nbsp;</td>
                        </tr>
                    </tbody>
                </table>

## このセクションの他の記事