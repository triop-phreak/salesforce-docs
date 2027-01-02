---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21175add65b4ab8a73dd428c02c4767961f48755c1fbef891ee38d321b481326
title: 認証
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/security_auth.md
canonical_url: https://help.tableau.com/current/server/ja-jp/security_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ba65a6c226a24ed11f5782a73e39c131192441368ccb7aafecd9d0c4f7416fa
description: Understand authentication options for signing in to Tableau Cloud.
---
[メイン コンテンツに進む](#main-content)

# 認証

認証では、ユーザーの ID を検証します。Tableau Server にアクセスする必要がある人は、その目的がサーバーの管理やコンテンツのパブリッシュ、参照、管理のいずれであっても、ユーザーとして Tableau Server リポジトリに追加される必要があります。認証方法は Tableau Server (「ローカル認証」) によって実行されるか、外部プロセスによって認証が実行される場合があります。後者では、Kerberos、SSPI、SAML、OpenID などの外部認証技術を使用するように Tableau Server を構成する必要があります。いずれの場合でも、認証がローカルと外部のどちらで実行されるかに関係なく、Tableau Server リポジトリに各ユーザーの ID を示す必要があります。リポジトリではユーザー ID の認証メタデータが管理されます。

Tableau Server on Linux については、[「認証」](https://help.tableau.com/current/server-linux/ja-jp/security_auth.htm "新しいブラウザー タブでトピックを開く")を参照してください。

すべてのユーザー ID は最終的に Tableau Server リポジトリに表示され、保存されますが、Tableau Server のアカウントはアイデンティティ ストアで管理する必要があります。LDAP とローカルという、2 つの相互排他的なアイデンティティ ストア オプションがあります。Tableau Server では任意の LDAP ディレクトリがサポートされますが、Active Directory の LDAP 実装で最適化されます。または、LDAP ディレクトリを実行していない場合は、Tableau Server のローカル アイデンティティ ストアを使用できます。詳細については、[アイデンティティ ストア](https://help.tableau.com/current/server/ja-jp/plan_identity_store.htm)を参照してください。

次の表に示されているように、実装するアイデンティティ ストアのタイプの一部によって、認証オプションが決まります。

<table style="width: 100%;" class="simple-table">
                        <colgroup><col style="width: 10%;">
                        <col style="width: 10%;">
                        <col style="width: 10%;">
                        <col style="width: 10%;">
                        <col style="width: 10%;">
                        <col style="width: 10%;">
                        <col style="width: 10%;">
                        <col style="width: 10%;">
                        <col style="width: 10%;">
                        <col style="width: 10%;">
                        </colgroup><tbody>
                            <tr>
                                <th rowspan="2">
                                    <p rowspan="2">アイデンティティ&nbsp;</p>
                                    <p rowspan="2">ストア</p>
                                </th>
                                <th colspan="9">認証方法</th>
                            </tr>
                            <tr>
                                <td>基本</td>
                                <td>SAML</td>
                                <td>サイト SAML</td>
                                <td>Kerberos</td>
                                <td>(Windows のみ)<p>Windows</p><p>ログオン</p><p>(Microsoft</p><p>SSPI)</p></td>
                                <td>OpenID<p>接続</p></td>
                                <td>接続済みアプリ</td>
                                <td>信頼できる<p>認証</p></td>
                                <td>相互<p>SSL</p></td>
                            </tr>
                            <tr>
                                <td>ローカル</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                            </tr>
                            <tr>
                                <td>Active<p>Directory</p></td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                            </tr>
                            <tr>
                                <td>LDAP</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                            </tr>
                        </tbody>
                    </table>

アクセスや管理のパーミッションは、サイト ロールを通じて実装されます。サイト ロールは、どのユーザーが管理者であり、どのユーザーがサーバー上のコンテンツ消費者やパブリッシャーであるかを定義します。管理者、サイト ロール、グループ、ゲスト ユーザー、ユーザー関連の管理タスクの詳細については、[「ユーザー」](https://help.tableau.com/current/server/ja-jp/users.htm)および[「ユーザーのサイト ロール」](https://help.tableau.com/current/server/ja-jp/users_site_roles.htm)を参照してください。

**注**: 認証において、ユーザーはサーバー上にアカウントを持っているという理由で Tableau Server 経由での外部データ ソースへのアクセスを許可されていないと理解することが重要です。つまり、既定の構成では、Tableau Server は外部データ ソースに対するプロキシとしての役割を果たしません。このようなアクセスには、Tableau Server でデータ ソースの追加構成を行うか、ユーザーが Tableau Desktop からの接続したときにデータ ソースで認証を行う必要があります。

## アドオン認証の互換性

一部の認証方法は組み合わせて使用できます。次の表に、組み合わせ可能な認証方法を示します。"X" でマークされたセルは、組み合わせ可能な認証セットを示します。空白セルは、互換性のない認証セットを示します。

<table style="width: 100%;" class="simple-table">
                        <colgroup><col style="width: 11%;">
                        <col style="width: 11%;">
                        <col style="width: 11%;">
                        <col style="width: 11%;">
                        <col style="width: 11%;">
                        <col style="width: 11%;">
                        <col style="width: 11%;">
                        <col style="width: 11%;">
                        <col style="width: 11%;">
                        </colgroup><tbody>
                            <tr>
                                <th>&nbsp;</th>
                                <td>接続済みアプリ</td>
                                <td>信頼できる認証</td>
                                <td>サーバー全体の SAML</td>
                                <td>サイト SAML</td>
                                <td>Kerberos</td>
                                <td>(Windows のみ)<p>自動ログオン (Microsoft</p><p>SSPI)</p></td>
                                <td>相互 SSL</td>
                                <td>OpenID Connect</td>
                            </tr>
                            <tr>
                                <td>Tableau 連携アプリ</td>
                                <td style="text-align: center;">N/A</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                            </tr>
                            <tr>
                                <td>信頼できる認証</td>
                                <td>&nbsp;</td>
                                <td style="text-align: center;">N/A</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                            </tr>
                            <tr>
                                <td>サーバー全体の SAML</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">N/A</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                            </tr>
                            <tr>
                                <td>サイト SAML</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">N/A</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                            </tr>
                            <tr>
                                <td>Kerberos</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">N/A</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                            </tr>
                            <tr>
                                <td>自動ログオン (Microsoft SSPI)</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">N/A</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                            </tr>
                            <tr>
                                <td>相互 SSL</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">N/A</td>
                                <td style="text-align: center;">&nbsp;</td>
                            </tr>
                            <tr>
                                <td>OpenID Connect</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">N/A</td>
                            </tr>
                            <tr>
                                <td>パーソナル アクセス トークン (PAT)</td>
                                <td style="text-align: center;"><b>*</b>
                                </td>
                                <td style="text-align: center;"><b>*</b>
                                </td>
                                <td style="text-align: center;"><b>*</b>
                                </td>
                                <td style="text-align: center;"><b>*</b>
                                </td>
                                <td style="text-align: center;"><b>*</b>
                                </td>
                                <td style="text-align: center;"><b>*</b>
                                </td>
                                <td style="text-align: center;"><b>*</b>
                                </td>
                                <td style="text-align: center;"><b>*</b>
                                </td>
                            </tr>
                        </tbody>
                    </table>

**\*** PAT は、設計上、これらの列にリストされている認証メカニズムと直接連携して REST API に対して認証を行うことはありません。代わりに、PAT は Tableau Server ユーザー アカウントの認証資格情報を使用して REST API に対する認証を行います。

## クライアント認証の互換性

### ユーザー インターフェイス (UI) を通じて処理される認証

<table style="width: 100%;" class="simple-table">
                        <colgroup><col style="width: 9%;">
                        <col style="width: 9%;">
                        <col style="width: 9%;">
                        <col style="width: 9%;">
                        <col style="width: 9%;">
                        <col style="width: 9%;">
                        <col style="width: 9%;">
                        <col style="width: 9%;">
                        <col style="width: 9%;">
                        <col style="width: 9%;">
                        <col style="width: 9%;">
                        </colgroup><tbody>
                            <tr>
                                <th rowspan="2">
                                    <p rowspan="2">クライアント</p>
                                </th>
                                <th colspan="9">認証方法</th>
                                <td>&nbsp;</td>
                            </tr>
                            <tr>
                                <td>基本</td>
                                <td>SAML</td>
                                <td>サイト SAML</td>
                                <td>Kerberos</td>
                                <td>(Windows のみ)<p>Windows</p><p>ログオン</p><p>(Microsoft</p><p>SSPI)</p></td>
                                <td>OpenID<p>接続</p></td>
                                <td>接続済みアプリ</td>
                                <td>信頼できる<p>認証</p></td>
                                <td>相互<p>SSL</p></td>
                                <td>パーソナル アクセス トークン (PAT)</td>
                            </tr>
                            <tr>
                                <td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>
                                </td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td>&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">X</td>
                                <td>&nbsp;</td>
                            </tr>
                            <tr>
                                <td>
                                    <p>Tableau Prep Builder</p>
                                </td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td>&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">X</td>
                                <td>&nbsp;</td>
                            </tr>
                            <tr>
                                <td>Tableau Mobile</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X<p>(iOS のみ <b>*</b>)</p></td>
                                <td style="text-align: center;">X<p><b>**</b></p></td>
                                <td style="text-align: center;">X</td>
                                <td>&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">X</td>
                                <td>&nbsp;</td>
                            </tr>
                            <tr>
                                <td>Web ブラウザー</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X<p><b>***</b></p></td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">X</td>
                                <td>&nbsp;</td>
                            </tr>
                        </tbody>
                    </table>

**\*** Kerberos SSO は Android ではサポートされていませんが、ユーザー名とパスワードへのフォールバックは可能です。詳細については、[注 5: Android プラットフォーム](https://help.tableau.com/current/server/ja-jp/kerberos_browser.htm#note5)を参照してください。

**\*\*** SSPI は Tableau Mobile アプリの Workspace ONE バージョンとは互換性がありません。

**\*\*\*** 埋め込みのワークフローのみ。

### 認証はプログラムで処理されます

<table style="width: 100%;" class="simple-table">
                        <colgroup><col style="width: 9%;">
                        <col style="width: 9%;">
                        <col style="width: 9%;">
                        <col style="width: 9%;">
                        <col style="width: 9%;">
                        <col style="width: 9%;">
                        <col style="width: 9%;">
                        <col style="width: 9%;">
                        <col style="width: 9%;">
                        <col style="width: 9%;">
                        <col style="width: 9%;">
                        </colgroup><tbody>
                            <tr>
                                <th rowspan="2">
                                    <p rowspan="2">クライアント</p>
                                </th>
                                <th colspan="9">認証方法</th>
                                <td>&nbsp;</td>
                            </tr>
                            <tr>
                                <td>基本</td>
                                <td>SAML</td>
                                <td>サイト SAML</td>
                                <td>Kerberos</td>
                                <td>(Windows のみ)<p>Windows</p><p>ログオン</p><p>(Microsoft</p><p>SSPI)</p></td>
                                <td>OpenID<p>接続</p></td>
                                <td>接続済みアプリ</td>
                                <td>信頼できる<p>認証</p></td>
                                <td>相互<p>SSL</p></td>
                                <td>パーソナル アクセス トークン (PAT)</td>
                            </tr>
                            <tr>
                                <td>REST API</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">X</td>
                            </tr>
                            <tr>
                                <td>tabcmd 2.0</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">X</td>
                            </tr>
                            <tr>
                                <td>tabcmd</td>
                                <td style="text-align: center;">X</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                                <td style="text-align: center;">&nbsp;</td>
                            </tr>
                        </tbody>
                    </table>

## ローカル認証

サーバーがローカル認証を使用するよう構成されている場合、Tableau Server でユーザーを認証します。Tableau Desktop、tabcmd、API、Web クライアントのいずれかでサインインするとき、ユーザーが認証資格情報を入力すると、Tableau Server はその認証資格情報を検証します。

このシナリオを有効にするには、最初に各ユーザーの ID を作成する必要があります。ID を作成するには、ユーザー名とパスワードを指定します。サーバー上のコンテンツにアクセス、またはコンテンツを操作するには、ユーザーにサイト ロールが割り当てられている必要があります。[tabcmd コマンド](https://help.tableau.com/current/server/ja-jp/tabcmd_cmd.htm)または [REST API](https://help.tableau.com/current/api/rest_api/en-us/help.htm#REST/rest_api.htm) を使用して、Tableau Server のサーバー UI にユーザー アイデンティティを追加できます。

また、大きな関連ユーザー グループ セット (例:「マーケティング」) の役割の管理と割り当てに役立つよう、Tableau Server 内でグループを作成することもできます。

Tableau Server をローカル認証で構成する場合は、パスワードによるログイン試行の失敗に対するパスワード ポリシーおよびアカウントのロックアウトを設定できます。[ローカル認証](https://help.tableau.com/current/server/ja-jp/local_auth.htm)を参照してください。

**注:** 多要素認証を備えた Tableau (Tableau with MFA) は、Tableau Cloud のみで使用できます。

## 外部認証ソリューション

Tableau Server を構成して、多くの外部認証ソリューションを使用して動作できるようにします。

### NTLM および SSPI

Tableau Server を構成してインストール中に Active Directory を使用する場合、NTLM が既定のユーザー認証方法となります。

ユーザーが Tableau Desktop または Web クライアントから Tableau Server にログオンすると、認証資格情報は Active Directory に渡されます。その後 Active Directory はそれらを検証し、Tableau Server にアクセス トークンを送信します。次に、Tableau Server はリポジトリに保存されているサイト ロールに基づいて Tableau リソースへのユーザー アクセスを管理します。

Tableau Server が Active Directory 内の Windows コンピューターにインストールされる場合、オプションで自動ログオンを有効にできます。このシナリオでは、Tableau Server が Microsoft SSPI を使用し、Windows ユーザー名とパスワードに基づいて自動的にユーザーをサインインさせます。これにより、シングル サインオン (SSO) のような操作が実現します。

Tableau Server で SAML、信頼できる認証、ロードバランサー、またはプロキシ サーバーを設定する予定がある場合は、SSPI を有効にしないでください。SSPI は、これらのシナリオではサポートされていません。[tsm authentication sspi <commands>](https://help.tableau.com/current/server/ja-jp/cli_authentication_tsm.htm#TSMSspi)を参照してください。

### Kerberos

Kerberos を使用するように Active Directory で Tableau Server を構成することができます。[Kerberos](https://help.tableau.com/current/server/ja-jp/kerberos.htm)を参照してください。

### SAML

Tableau Server を構成して SAML (Security Assertion Markup Language) 認証を使用できます。SAML を使用すると、外部 ID プロバイダー (IdP) はユーザーの認証資格情報を認証、セキュリティ アサーションを Tableau Server に送信し、ユーザー ID に関する情報を提供します。

詳細については、「[SAML](https://help.tableau.com/current/server/ja-jp/saml.htm)」を参照してください。

### OpenID Connect

OpenID Connect (OIDC) は、ユーザーが Google などの ID プロバイダー (IdP) にサインインできるようにする標準認証プロトコルです。ユーザーは IdP に正常にサインインした後、自動的に Tableau Server へサインインされます。Tableau Server で OIDC を使用するには、ローカル アイデンティティ ストアを使用するようにサーバーを構成する必要があります。Active Directory または LDAP アイデンティティ ストアは OIDC ではサポートされていません。詳細については、[OpenID Connect](https://help.tableau.com/current/server/ja-jp/openid_auth.htm)を参照してください。

### 相互 SSL

相互 SSL を使用すると、Tableau Desktop、Tableau Mobile、およびその他の承認済み Tableau クライアントは、Tableau Server に直接セキュアにアクセスできるようになります。相互 SSL では、有効な SSL 証明書を持つクライアントが Tableau Server に接続するときに、Tableau Server でクライアント証明書の存在を確認し、クライアント証明書内のユーザー名に基づいてユーザーを認証します。クライアントに有効な SSL 証明書がない場合、Tableau Server は接続を拒否することができます。詳細については、[相互 SSL 認証の構成](https://help.tableau.com/current/server/ja-jp/ssl_config_mutual.htm)を参照してください。

### 接続済みアプリ

#### 直接信頼

Tableau 接続済みアプリを使用すると、Tableau Server サイトと Tableau コンテンツが埋め込まれている外部アプリケーションとの間に明示的な信頼関係を構築できるため、シームレスで安全な認証エクスペリエンスを実現できます。接続済みアプリを使用すると、JSON Web トークン (JWT) を使用して Tableau REST API へのアクセスをプログラムで承認することもできます。詳細については、「[Tableau 接続済みアプリを使用してアプリケーションを統合する](https://help.tableau.com/current/server/ja-jp/connected_apps.htm)」を参照してください。

#### EAS または OAuth 2.0 信頼

Tableau Server に外部認証サーバー (EAS) を登録すると、OAuth 2.0 標準プロトコルを使用して、Tableau Server と EAS の間に信頼関係を構築できます。この信頼関係により、IdP を介して、埋め込み Tableau コンテンツへのシングル サインオンのエクスペリエンスをユーザーに提供できます。EAS を登録すると、JSON Web トークン (JWT) を使用して Tableau REST API へのアクセスをプログラムで承認することもできます。詳細については、「[OAuth 2.0 信頼を使用して接続済みアプリを設定する](https://help.tableau.com/current/server/ja-jp/connected_apps_eas.htm)」を参照してください。

### 信頼できる認証

信頼できる認証 (「信頼できるチケット」とも呼ばれます) を使用すると、Tableau Server と 1 つ以上の Web サーバーとの間で信頼関係を設定できます。Tableau Server が信頼できる Web サーバーから要求を受け取ると、Tableau Server は Web サーバーで必要とされる認証は既に処理されていると見なします。Tableau Server は、引き替え可能なトークンまたはチケットを含む要求を受け取り、ユーザー ロールおよびパーミッションを考慮したカスタマイズされたビューをユーザーに表示します。詳細については、「[信頼できる認証](https://help.tableau.com/current/server/ja-jp/trusted_auth.htm)」を参照してください。

### LDAP

ユーザー認証に LDAP を使用するように Tableau Server を構成することもできます。ユーザーは認証資格情報を Tableau Server に送信して承認されてから、ユーザーの認証資格情報を使用して LDAP インスタンスへのバインドを試行します。バインドが機能したら、認証資格情報が有効になり、Tableau Server よりユーザーにセッションが付与されます。

「バインディング」は、クライアントが LDAP サーバーへのアクセスを試行するときに発生するハンドシェイク/認証手順です。Tableau Server では、さまざまな非認証関連クエリ (ユーザーおよびグループのインポートなど) を作成する場合に実行します。

ユーザーの認証資格情報を確認するときに、Tableau Server で使用するバインドのタイプを設定できます。Tableau Server では、GSSAPI およびシンプル バインドがサポートされています。シンプル バインドでは、認証資格情報を LDAP インスタンスに直接渡します。SSL を構成してバインド通信を暗号化することをお勧めします。このシナリオの認証は、ネイティブ LDAP ソリューションまたは SAML などの外部プロセスで受ける可能性があります。

LDAP の計画および構成の詳細については、[アイデンティティ ストア](https://help.tableau.com/current/server/ja-jp/plan_identity_store.htm#plan)および[外部のアイデンティティ ストアの構成リファレンス](https://help.tableau.com/current/server/ja-jp/ldap_config.htm)を参照してください。

### SCIM

Tableau Server の SCIM (クロスドメイン アイデンティティ管理) は、外部のクラウドベースの ID プロバイダー (IdP) からユーザーやグループをプロビジョニングしたり管理したりすることを自動化するための標準です。SCIM は認証方法ではありませんが、ユーザーをプロビジョニングします。その後、ユーザーは Tableau Server 用に構成された方法を使用して認証を行います。詳細については、「[SCIM](https://help.tableau.com/current/server/ja-jp/scim_config_online.htm)」を参照してください。

## その他の認証シナリオ

- REST API: [サインインとサインアウト (認証)](https://help.tableau.com/current/api/rest_api/en-us/help.htm#REST/rest_api_concepts_auth.htm)
    
    **注:** REST API は、SAML のシングル サインオン (SSO) をサポートしていません。
- モバイル デバイス認証: [Tableau Mobile へのシングル サインオン](https://help.tableau.com/current/mobile/mobile-admin/ja-jp/admin_mobile_sso.htm)
- TSM クライアントの証明書の信頼: [TSM クライアントの接続](https://help.tableau.com/current/server/ja-jp/tsm_overview.htm#Connecti)

## データ アクセスとソース認証

多種のデータ ソースに対応する多数の異なる認証プロトコルをサポートするように、Tableau Server を設定できます。データ接続認証は、Tableau Server 認証とは独立している場合があります。

たとえば、Tableau Server に対するユーザー認証はローカル認証を使用して設定し、特定のデータ ソースに対しては OAuth、または SAML 認証を設定することができます。[データ接続認証](https://help.tableau.com/current/server/ja-jp/security_data_connection_auth.htm)を参照してください。

## このセクションの他の記事