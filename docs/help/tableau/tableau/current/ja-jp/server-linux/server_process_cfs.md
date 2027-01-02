---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2492955fc3ba00d571d2c9b586b14209cf8d071d283430522773a7297d465d9d
title: Tableau Server クライアント ファイル サービス
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_process_cfs.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_process_cfs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 987ea6a0169d30d5bc9a7ccc4065649870d11f1c2188e43e67b8d77eb43181c2
description: Understand the Tableau Server Client File Service (CFS).
---
[メイン コンテンツに進む](#main-content)

# Tableau Server クライアント ファイル サービス

クライアント ファイル サービス (CFS) は、TSM が必要とするファイル (証明書、カスタマイズ ファイルなど) を保存および配布します。クライアント ファイル サービスによって管理されるファイルは、展開全体に配布される前に名前が変更され、難読化されます。このプロセスでは、Tableau サービスに必要なファイル属性もパラメーター化されます。その結果、ファイルはファイル システムの 1 つのファイルの場所にマッピングされません。CFS で管理されるすべてのファイルの外部バックアップがあることを確認します。

以下のファイルは CFS によって管理されます。

- SAML 証明書ファイル
- SAML キー ファイル
- SAML IdP メタデータ ファイル
- OpenID.static.file
- Kerberos.keytab ファイル
- LDAP Kerberos keytab ファイル
- LDAP Kerberos conf ファイル
- 相互 SSL 証明書ファイル
- 相互 SSL 失効ファイル
- カスタマイズ ヘッダー ロゴ ファイル
- カスタマイズ サインイン ロゴ ファイル
- カスタマイズ コンパクト ロゴ ファイル

以下のファイルは CFS によって管理や配布が行われません。

- 外部 SSL ファイル。外部 SSL 用の証明書とキー ファイルは、調整サービスによって保存および管理されます。これらのファイルを手動で配布する必要はありません。
- LDAP 外部アイデンティティ ストアの SSL ファイルこれらの SSL 証明書ファイルは、クラスタ内の各ノードに手動で配布する必要があります。[外部の LDAP アイデンティティ ストアへの暗号化チャネルの構成](https://help.tableau.com/current/server-linux/ja-jp/config_encrypt_ldap.htm)を参照してください。

クライアント ファイル サービスの機能は、ファイル ストアがビジネス サービスで必要なファイルに対して実行する機能とよく似ています。既定では、CFS は Tableau Server インストールの最初のノードにのみインストールされます。CFS で高可用性を構成するには、調整サービスを展開する各ノードで CFS のインスタンスを構成することを推奨します。

クラスターでは、CFS の唯一のインスタンスを実行しているノードに障害が発生すると、CFS によって管理されているファイルが失われるため、証明書とカスタム イメージをもう一度インポートし、関連する構成を変更して、CFS のこれらのファイルをもう一度設定する必要があります。

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0">
                    <colgroup><col class="TableStyle-Basic-Border-Column-Column1">
                    
                    <col class="TableStyle-Basic-Border-Column-Column1">
                    
                    </colgroup><tbody>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>プロセス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                <p>
                                     Client File Service
                                </p>
                            </td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>ステータス</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyD-Column1-Body1">
                                 Client File Service プロセスのステータスは [ステータス] ページに表示されません。ステータスを表示するには、TSM CLI を使用します。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/service_viewstatus.htm" class="xref">サーバー プロセス ステータスの表示</a>を参照してください。</td>
                        </tr>
                        <tr class="TableStyle-Basic-Border-Body-Body1">
                            <td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>ロギング</strong>
                            </td>
                            <td class="TableStyle-Basic-Border-BodyA-Column1-Body1">
                                 Client File Service プロセスが生成したログは <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>clientfileservice</code> にあります。詳細については、<a href="https://help.tableau.com/current/server-linux/ja-jp/logs_loc.htm" class="xref">Tableau Server ログとログ ファイルの場所</a>を参照してください。</td>
                        </tr>
                    </tbody>
                </table>

CFS のプロセスが失敗するとどうなりますか? クラスタに機能している CFS プロセスが 1 つ以上ある限り、影響はありません。コントローラーは、ファイル転送要求を他の機能している CFS プロセスにリダイレクトします。

エラーが発生したクライアント ファイル サービスのプロセスは、コンピューター自体に他の点で問題がない限り自動的に再起動します。