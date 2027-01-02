---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1301ca082ef15d8689b1cb8cdd05b8b4c60a380889c8177cb898f44e8e2d156a
title: Tableau Server のプロキシとロード バランサーの設定
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/proxy.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/proxy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 793931c95ae1c9540489374735933312e27ff08fcfc83bd81a2606a047740da2
description: Configure forward proxies, reverse proxies, and load balancers for Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server のプロキシとロード バランサーの設定

多くの企業において、Tableau Server はインターネットと通信する必要があります。Tableau Server は保護された内部ネットワーク内で動作するように設計されました。Tableau Server をインターネット上や DMZ で直接設定しないでください。お使いのネットワークとインターネットとの間の通信は、プロキシ サーバーを使用して仲介するようお勧めします。フォワード プロキシ サーバーは、ネットワーク内部からインターネット上のターゲットへのトラフィックを仲介します。リバース プロキシ サーバーとロード バランサーは、インターネットからネットワーク内のターゲットへのトラフィックを仲介します。

## 誰がこの記事を読むべきか

この記事は、ネットワーク、ロード バランサー、ゲートウェイ プロキシの一般的なソリューションの経験がある IT プロフェッショナル向けです。この記事では、Tableau でいつ、どのようにインターネット アクセスが必要になるかを説明し、インターネットとのアクセスにプロキシ サーバーとロード バランサーを使用できるように、ご利用のネットワークと Tableau を設定する方法について説明します。多くのサード パーティ プロキシ ソリューションを使用できるので、この記事のいくらかのコンテンツは必然と一般的なものになります。

プロキシ サーバーを構成する前に、[インターネットとの通信](https://help.tableau.com/current/server-linux/ja-jp/plan_network.htm)を参照してください。

## フォワード プロキシ サーバーの構成

Tableau Server からインターネットへの通信を有効にするには、フォワード プロキシ サーバーの背後で Tableau Server を展開します。Tableau Server がインターネットへのアクセスを必要とする場合、要求を直接インターネットに送ることはしません。代わりに、フォワード プロキシに要求を送ることで、要求が転送されます。フォワード プロキシは、管理者がインターネットへのトラフィックで、ロード バランシング、サイトへのアクセスのブロックなどのタスクを管理するのをサポートします。

フォワード プロキシを使用する場合、トラフィックをフォワード プロキシに送るために、ネットワーク内で Tableau Server を実行するコンピューターを構成する必要があります。Tableau Server では、パススルー認証または手動プロキシ認証はサポートされていません。

フォワード プロキシ ソリューションで OpenID 認証を実行している場合は、追加の構成が必要です。「[OpenID Connect に対応するように Tableau Server を構成する](https://help.tableau.com/current/server-linux/ja-jp/openid_auth_server_config.htm#Configur)」を参照してください。

### フォワード プロキシを使用するための Tableau Server on Linux の構成

インストール プロセスの一部としてフォワード プロキシ ソリューションを使用するように Tableau Server を構成することをお勧めします。具体的には、[TSM のインストールと初期化](https://help.tableau.com/current/server-linux/ja-jp/setup.htm)の説明に従い、`./initialize-tsm` を実行時に Tableau Server を設定します。

以下の手順では、Linux 上の Tableau Server 用のフロントエンドプロキシ構成ファイルを作成する方法について説明します。

この構成ファイルは、次のディレクトリに保存されています。

`~<unprivileged_user>/.config/systemd/tableau_server.conf.d`

既定では、Tableau Server によって、権限なしユーザー、`tableau` が作成されます。したがって、構成ディレクトリへのデフォルトのパスは次のとおりです。

`~tableau/.config/systemd/tableau_server.conf.d`

このトピックおよび以下の構成ファイルのプロキシ構成ファイルは、 `20-proxy.conf` と呼ばれます。このファイルには独自の規則に従って名前を付けることができますが、.conf 拡張子を使用する必要があります。ファイル名に応じて、 `tableau_server.conf.d` ディレクトリに格納されているファイルを語彙的オーダーで処理します。

1. `tsm stop` コマンドを実行します。
2. 権限なしのユーザーとしてセッションを開始します。既定では、インストール時に Tableau Server は `tableau` という権限なしユーザーを作成します。次のコマンドを実行します。
    
    `sudo su -l tableau`
3. `tableau_server.conf.d` ディレクトリに `20-proxy.conf` ファイルを作成するか、開きます。セットアップ中にプロキシを構成した場合、 `20-proxy.conf` ファイルは既に作成されています。
    
    - ファイルの作成。次のコマンドを実行します。
        
        `touch ~tableau/.config/systemd/tableau_server.conf.d/20-proxy.conf`
    - テキスト エディターで `20-proxy.conf` ファイルを開きます。
4. _プロキシ構成ファイルの内容_ をファイルにコピーします。既存のファイルを編集している場合は、構成を削除しないように注意してください。_プロキシ構成ファイルの内容_ には、フォワードプロキシ構成の設定方法に関する説明が含まれています。ファイルを編集して保存したら、ステップ 5 に進みます。

プロキシ構成ファイルの内容

```

# Always edit this file on Tableau Server as the unprivileged user. By default, tableau, is the unprivileged user created by Tableau Server during installation.
# Set environment variables http_proxy and https_proxy to point to your proxy host.
# For example, to set the proxy to example-host for ports 80 and 443, run the following commands:
#
http_proxy=http://example-host:80/
https_proxy=http://example-host:443/
#
# Take care to use 'http' when you specify the URL for the https_proxy environmental variable.  
# Do not specify the 'https' protocol for the value of  the https_proxy environmental variable.
#                   
# To bypass the proxy server, specify exceptions in the no_proxy variable. Use this variable if your proxy server does not route internal addresses. 
# You must also add exceptions to this proxy configuration to guarantee that all communications within a local Tableau Server cluster (if you have one now or will have one later) do not route to the proxy server. 
# Enter both the host name and the IP address for each computer. Additionally, include the cannonical host name (localhost) and IP address (127.0.0.1) for the local computer.
# For example, to specify exceptions for a three-node cluster:
#
no_proxy="localhost,127.0.0.1,hostname1,hostname2,hostname3,IP1,IP2,IP3"
#									
# Where "hostname1" is the actual hostname of node 1, and "IP1" is the actual IP address of node 1, etc.
```

6. Tableau シェルを終了します。次のコマンドを実行します。
    
    `exit`
7. TSM ビジネス サービスを再起動します。次のスクリプト コマンドを実行します。
    
    `sudo /opt/tableau/tableau_server/packages/scripts.<version>/stop-administrative-services`
    
    `sudo /opt/tableau/tableau_server/packages/scripts.<version>/start-administrative-services`
8. TSM を再起動します。
    
    `tsm restart`

## サーバー クラッシュ レポーター

組織でプロキシ サーバーを使用してインターネットに接続する場合は、Tableau Server のクラッシュ レポーターでプロキシを使用するように構成する必要があります。Tableau Server でプロキシを使用するように既に構成している場合でも、別途、サーバー クラッシュ レポーターも構成する必要があります。サーバー クラッシュ レポーターでプロキシを構成するには、[サーバー クラッシュ レポーターの構成](https://help.tableau.com/current/server-linux/ja-jp/crashdata_server_config_keys.htm)を参照してください。

## リバース プロキシとロード バランサーが Tableau Server と連携するしくみ

リバース プロキシとロード バランサーは、外部 (インターネット) のクライアントから要求を受信し、Tableau Server に転送するサーバーです。これらのソリューションは、特定の Tableau Server の個別 IP アドレスをインターネットに公開しなくても、Tableau Server をインターネットで使用可能にします。また、社外のユーザーがアクセスできる場所にデータを格納しないよう、認証デバイスおよびパススルー デバイスとして動作させます。PCI や、HIPAA、SOX などのさまざまなプライバシー規制の対象となる組織にとって、この要件が重要となる場合があります。

次の図は、リバース プロキシやロード バランサー (LB) を使用するように設定されている Tableau Server に対し、クライアントが要求を行った場合の通信パスを示しています。

![コンピューター、クラウド、サーバー間のデータフローの図。](/tableau/current/ja-jp/server-linux/ja-jp/Img/everybody_client_access_reverse_proxy.PNG)

1. 外部クライアントは、Tableau Server への接続を開始します。クライアントは、リバース プロキシ サーバーや LB 用に設定されているパブリック URL (`https://tableau.example.com` など) を使用します (クライアントはリバース プロキシや LB にアクセスしていることを認識しません)。
2. 代わりに要求されるリバース プロキシ マップは、Tableau Server へのリクエストを渡します。シナリオによっては、Tableau Server に要求を渡す前提条件として、クライアントを (SSL/TLS を使用して) 認証するようリバース プロキシを構成することもできます。
3. Tableau Server は要求を取得し、リバース プロキシや LB に応答を送信します。
4. リバース プロキシや LB はコンテンツをクライアントに送り返します。クライアントに関しては、Tableau Server とやり取りを行ったにすぎないため、通信が中間サーバーによってパススルーされたことを知り得ません。

## TLS/SSL

ゲートウェイのシナリオによっては、自社ネットワークの外部からのトラフィックに対して TLS/SSL を使用するようリバース プロキシとロード バランサーを設定する必要があります。これにより、プライバシー、コンテンツの整合性、および認証を確保するのに役立ちます。また、その他のセキュリティ対策を展開してインターネット ゲートウェイと Tableau Server の間のトラフィックを保護している場合を除き、ゲートウェイ プロキシと Tableau Server の間に SSL を構成することをお勧めします。内部証明書または自己署名した証明書を使い、Tableau Server と他の内部コンピューターとの間のトラフィックを暗号化することができます。

## モバイル アクセス

Tableau Server は Tableau Mobile セッションのすべての HTTP 応答に X ヘッダーを追加します。既定では、大半のプロキシ ソリューションが X ヘッダーを維持します。ゲートウェイ ソリューションが X ヘッダーを維持しない場合は、モバイル クライアント セッションのすべての HTTP 応答でヘッダー `X-Tableau: Tableau Server` を維持するようにプロキシ サーバーとロード バランサーを設定する必要があります。

ゲートウェイで認証を設定している場合は、プロキシ サーバーや LB は Tableau Mobile の HTTP 要求に HTTP 302 で応答する必要があります。302 には、アイデンティティ プロバイダーのログイン ページへのリダイレクトが含まれている必要があります。302 の認証シーケンスが示されている図を確認するには、Tableau コミュニティの[「Tableau Mobile Authentication Sequence」(英語)](https://community.tableau.com/s/question/0D54T00000G54tDSAR/tableau-mobile-reverse-proxy-authentication-sequence) を参照してください。

## リバース プロキシ、ロード バランサー、ユーザー認証

Tableau Server は必ずユーザーを認証します。これは、組織用ゲートウェイでのインバウンド接続を認証する場合でも、Tableau Server がユーザーを認証することを示します。

ただし、すべてのクライアントがゲートウェイ ソリューションによるユーザー認証をサポートしているとは限りません。

- サポートしている Web ブラウザーでは、リバース プロキシや LB で SAML、OpenID Connect、Kerberos、Trusted Tickets、または手動の認証を使用できます。
- Tableau Mobile は、リバース プロキシや LB で SAML または手動の認証をサポートしています。iOS バージョン の Tableau Mobile では、リバース プロキシや LB を使用した Kerberos もサポートしています。上記と同様の推奨事項が適用されます。
- Tableau Prep では、リバース プロキシやロード バランサーを使用した認証はサポートしていません。リモート アクセスの場合は、VPN ソリューションを使用するか、Tableau Prep から Tableau Server に直接トラフィックをルーティングするようにゲートウェイ サービスを設定して認証を行います。
- Tableau Desktop では、トラフィックが最終認証のために Tableau Server にルーティングされる前に、認証モジュールがリバース プロキシで事前認証を実行している場合、リバース プロキシを使用した認証がサポートされます。詳細については、「_企業環境への Tableau Server 導入ガイド_」の「[パート 5 - Web 層の構成](https://help.tableau.com/current/guides/enterprise-deployment/ja-jp/edg_part5.htm)」および「[Independent Gateway を使用した認証モジュールの構成](https://help.tableau.com/current/server-linux/ja-jp/server_tsig_configure_auth_mod.htm)」を参照してください。

組織が Active Directory で認証している場合:

- Tableau Server を Kerberos 用に構成する前に、Tableau Server をリバース プロキシ用に構成する必要があります。詳細については、[Kerberos の構成](https://help.tableau.com/current/server-linux/ja-jp/config_kerberos.htm)を参照してください。

## リバース プロキシ サーバーやロード バランサーと連携させるための Tableau Server の設定

Tableau Server を構成する前に、プロキシ サーバー構成に関する次の情報を収集する必要があります。Tableau Server を構成するには、`tsm configuration set` コマンドを使用します。収集する必要のある情報は、`tsm` 実行の際に必要となるオプションに対応します。

以下の tsm オプションの大半も、ロード バランサーの背後で動作する Tableau Server 展開を設定するために使用できます。詳細については、[ロード バランサーの追加](https://help.tableau.com/current/server-linux/ja-jp/distrib_lb.htm)を参照してください。

<table class="simple-table">
                    <colgroup><col style="width: 25%;">
                    <col style="width: 50%;">
                    <col style="width: 25%;">
                    </colgroup><thead>
                        <tr>
                            <th>アイテム</th>
                            <th>説明</th>
                            <th>対応する <code>tsm configuration set</code> オプション</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td style="font-weight: normal;"><span style="font-weight: normal;">IP アドレス</span>または<code>CNAME</code></td>
                            <td>
                                <p>このオプションでは、IP アドレスまたは CNAME のいずれかを入力できます。</p>
                                <p>プロキシ サーバーとロード バランサーのパブリック IP アドレス。IP アドレスは、<code>203.0.113.0</code> などの IPv4 形式になります。また、静的 IP である必要があります。</p>
                                <p>静的 IP を提供できない場合や、クラウド プロキシまたは外部ロード バランサーを使用している場合は、クライアントが Tableau Server への接続に使用する CNAME (Canonical Name = 正規名) DNS 値を指定できます。この CNAME 値は、リバース プロキシ ソリューションで Tableau Server と通信するように設定する必要があります。</p>
                            </td>
                            <td><code>gateway.trusted</code>
                            </td>
                        </tr>
                        <tr>
                            <td>FQDN</td>
                            <td>Tableau Server へのアクセスに使用される完全修飾ドメイン名 (<code>tableau.example.com</code> など)。Tableau Server は、このオプションのコンテキストの切り替えをサポートしていません。たとえば、以下の URL はサポートされていません。<code>example.com/tableau</code>。</td>
                            <td><code>gateway.public.host</code>
                            </td>
                        </tr>
                        <tr>
                            <td>非完全修飾ドメイン名</td>
                            <td>プロキシサーバーや LB のサブドメイン名。<code>tableau.example.com</code> の例では、サブドメイン名は <code>tableau</code> です。</td>
                            <td><code>gateway.trusted_hosts</code>
                            </td>
                        </tr>
                        <tr>
                            <td>別名</td>
                            <td>プロキシ サーバーや LB の任意のパブリック代替名。たいていの場合、別名は CNAME 値を使って定義されます。例として、プロキシ サーバー <code>bigbox.example.com</code> および <code>ftp.example.com</code> や <code>www.example.com</code> の CNAME エントリがあります。</td>
                            <td><code>gateway.trusted_hosts</code>
                            </td>
                        </tr>
                        <tr>
                            <td>ポート</td>
                            <td>クライアントからリバース プロキシ サーバーへのトラフィックのポート番号。</td>
                            <td>
                                <p><code>gateway.public.port</code>
                                </p>
                            </td>
                        </tr>
                    </tbody>
                </table>

Tableau Server の分散インストールを使用している場合は、クラスタ内の初期ノードで次の `tsm` コマンドを実行します。

1. 次のコマンドを入力して、クライアントがプロキシ サーバーや LB を通じて Tableau Server にアクセスするために使用する FQDN を設定します。ここで、`name` は FQDN です。
    
    `tsm configuration set -k gateway.public.host -v '_name'_`
    
    たとえば、ブラウザーに `https://tableau.example.com` と入力して Tableau Server に到達した場合、次のコマンドを入力します。
    
    `tsm configuration set -k gateway.public.host -v 'tableau.example.com'`
2. 次のコマンドを入力して、プロキシ サーバーや LB のアドレスまたは CNAME を設定します。ここで、`server_address` は IPv4 アドレスまたは CNAME 値です。
    
    `tsm configuration set -k gateway.trusted -v '_server_ip_address'_`
    
    組織が複数のプロキシ サーバーや LB を使用している場合は、複数の IPv4 アドレスをコンマで区切りながら入力します。IP 範囲はサポートされていません。Tableau Server のスタート アップと初期化を改善するために、`gateway.trusted` のエントリー数を最小限に抑えます。
3. 次のコマンドを入力し、完全修飾ドメイン名や非完全修飾ドメイン名、別名など、プロキシ サーバーや LB の代替名を指定します。名前が複数ある場合は、名前をコンマで区切ります。
    
    `tsm configuration set -k gateway.trusted_hosts -v '_name1_, _name2_, _name3'_`
    
    例:
    
    `tsm configuration set -k gateway.trusted_hosts -v 'proxy1.example.com, proxy1, ftp.example.com, www.example.com'`
4. プロキシ サーバーがインターネットとの通信に SSL を使用している場合、次のコマンドを実行します。これは、リバース プロキシ サーバーがポート 80 の代わりにポート 443 を使っていることを Tableau に伝えます。
    
    `tsm configuration set -k gateway.public.port -v 443`
    
    **注**: プロキシ サーバーが Tableau Server との通信に SSL を使用している場合、Tableau Server で SSL を設定して有効化する必要があります。
5. 次のコマンドを入力し、構成の変更をコミットします。
    
    `tsm pending-changes apply`
    
    保留中の変更にサーバーの再起動が必要な場合は、`pending-changes apply` コマンドの実行時に、再起動が行われることを知らせるメッセージが表示されます。このメッセージはサーバーが停止していても表示されますが、その場合には再起動は行われません。`--ignore-prompt` オプションを使用してメッセージが表示されないようにできますが、そのようにしても再起動に関する動作が変わることはありません。変更に再起動が必要ない場合は、メッセージなしで変更が適用されます。詳細については、[tsm pending-changes apply](https://help.tableau.com/current/server-linux/ja-jp/cli_pending-changes.htm#pending-changes-apply)を参照してください。

## Tableau Server と連携させるためのリバース プロキシ サーバーやロード バランサーの設定

クライアントがリバース プロキシやロード バランサーを通して Tableau Server にアクセスする場合、特定のメッセージ ヘッダーを保持 (または追加) する必要があります。具体的には、メッセージ チェーン内のすべてのサーバーを `gateway.trusted` および `gateway.trusted_hosts` の設定で示す必要があります。

次の図はシングル ホップのメッセージ チェーン用のヘッダー例を表しています。ここでは、プロキシ サーバーが直接 Tableau Server と通信しています。

![プロキシ経由でクライアントから Tableau へのデータ フローを示す図。](/tableau/current/ja-jp/server-linux/ja-jp/Img/everybody_client_access_config.png)

次の図はマルチ ホップのメッセージ チェーン用のヘッダー例を示しています。ここでは、メッセージが Tableau Server に接続する前に 2 つのプロキシ サーバーを横断しています。

![2 つのプロキシを経由してクライアントからサーバーに渡されるヘッダーの図。](/tableau/current/ja-jp/server-linux/ja-jp/Img/proxy_reverse_headers.png)

次の表は、これらのヘッダーについて、また Tableau Server 設定の構成にどう関連しているかについて説明します。

<table style="width: 100%;" class="simple-table">
                    <colgroup><col style="width: 25%;">
                    <col style="width: 50%;">
                    <col style="width: 25%;">
                    </colgroup><tbody>
                        <tr>
                            <td style="font-weight: bold;">ヘッダー</td>
                            <td><b>説明</b>
                            </td>
                            <td><b>関連した Tableau Server 設定</b>
                            </td>
                        </tr>
                        <tr>
                            <td><code>REMOTE_ADDR</code>と<code>X-FORWARDED-FOR</code> (<code>XFF</code>)</td>
                            <td>Tableau Server は、要求元の IP アドレスを特定するために、これらのヘッダーを必要としています。<code>X-FORWARDED-FOR</code> ヘッダーでは、IP アドレスのチェーンを接続が起きた順に Tableau Server に示す必要があります。</td>
                            <td><code>gateway.trusted</code> に設定した IP アドレスは <code>REMOTE_ADDR</code> で表される IP と一致しなくてはなりません。<code>gateway.trusted</code> に複数のアドレスを送信した場合、そのうち 1 つが <code>REMOTE_ADDR</code> で表される IP に一致しなくてはなりません。</td>
                        </tr>
                        <tr>
                            <td><code>HOST</code>と<code>X-FORWARDED&nbsp;HOST</code> (<code>XFH</code>)</td>
                            <td>これらのヘッダーは、Tableau Server がクライアントに返信する際、Tableau Server への絶対リンクを生成するために使用されます。<code>X-FORWARDED-HOST</code> ヘッダーでは、ホスト名を接続が起きた順に Tableau Server に示す必要があります。</td>
                            <td><code>X-FORWARDED-HOST</code> ヘッダーに表示されるホスト名は <code>gateway.trusted_hosts</code> で指定されるホスト名に含まれている必要があります。</td>
                        </tr>
                        <tr>
                            <td><code>X-FORWARDED-PROTO</code> (<code>XFP</code>)</td>
                            <td>クライアントからプロキシへのトラフィックで SSL が有効化され、プロキシから Tableau Server へのトラフィックでは有効化されていない場合、このヘッダーが必要です。<p>メッセージ ルートの各ホップで HTTP や HTTPS が保持されないシナリオでは、<code> X-FORWARDED-PROTO</code> ヘッダーが重要です。たとえばリバース プロキシが外部要求に SSL を必要としているが、リバース プロキシと Tableau Server の間のトラフィックが SSL を使用するよう構成されていない場合は、<code>X-FORWARDED-PROTO</code> ヘッダーが必要です。プロキシ ソリューションによって、<code>X-FORWARDED-PROTO</code> ヘッダーが自動的に追加される場合と追加されない場合があります。最後に、プロキシ ソリューションによっては、ポート転送を構成し、要求をポート 443 からポート 80 へ変換しなければならない場合があります。</p><p>関連する KB 記事: <a href="https://help.salesforce.com/s/articleView?id=001474173&amp;type=1" target="_blank">「"Unable to Sign In" and "Invalid username or password" Error With SAML After Upgrading」</a>。</p></td>
                            <td>
                                <p>リバース プロキシのポート構成 (クライアントからのインバウンド接続と Tableau Server へのアウトバウンド接続) は、対応するパラメーター: <code>gateway.public.port</code> で指定する必要があります。これはプロキシへの接続に使用されるポート クライアントです。</p>
                                <p>プロキシ サーバーが Tableau Server との通信に SSL を使用している場合、Tableau Server で SSL を設定して有効化する必要があります。</p>
                            </td>
                        </tr>
                    </tbody>
                </table>

## リバース プロキシとロード バランサーの設定を検証する

ゲートウェイから Tableau Server への設定を検証するには、Tableau Server の Web 作成または Tableau Desktop を使用して、ワークブックとデータソースをパブリッシュします。Web ブラウザーを使用してインターネットから Tableau Server に接続している場合、[推奨ブラウザー](https://www.tableau.com/ja-jp/products/techspecs#server)を使用していることを確認してください。既存のデータソースおよびパブリッシュしたデータソースを使用するワークブックをパブリッシュして表示します。以下のリンクを参照して、エンドユーザーによる Tableau Server の接続について理解してください。

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 65%;"> <col style="width: 35%;"></colgroup><tbody><tr><th>タスク</th><th>ドキュメント</th></tr><tr><td>Web 作成の概要。</td><td><a href="https://help.tableau.com/current/pro/desktop/ja-jp/web_author_home.htm" target="_blank">Web での Tableau の使用</a></td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> または Web ブラウザーから Tableau Server にログインする。</td><td><a href="https://help.tableau.com/current/pro/online/windows/ja-jp/sign_in_server.htm" target="_blank">Tableau Server または Online へのサインイン</a></td></tr><tr><td>ワークブックを Tableau Server にパブリッシュする。</td><td><a href="https://help.tableau.com/current/pro/desktop/ja-jp/publish_workbooks_howto.htm" target="_blank">ワークブックのパブリッシュ</a></td></tr><tr><td>データ ソースをパブリッシュする。</td><td><a href="https://help.tableau.com/current/pro/desktop/ja-jp/publish_datasources.htm" target="_blank">データ ソースのパブリッシュ</a></td></tr><tr><td>Tableau Server からワークブックを開く。</td><td><a href="https://help.tableau.com/current/pro/desktop/ja-jp/environ_workbooksandsheets_workbooks.htm#open-from-server" target="_blank">サーバーからワークブックを開く</a></td></tr><tr><td>サーバーからログアウトする (Desktop で)。</td><td><a href="https://help.tableau.com/current/pro/online/windows/ja-jp/sign_in_server.htm" target="_blank">Tableau Server または Online へのサインイン</a></td></tr><tr><td>Web ブラウザーからワークブックをダウンロードする。</td><td><a href="https://help.tableau.com/current/pro/desktop/ja-jp/export.htm" target="_blank">ワークブックのダウンロード</a></td></tr><tr><td>tabcmd (非サーバー クライアントから) が正常に動作しているかを確認する。</td><td><a href="https://help.tableau.com/current/server/ja-jp/tabcmd.htm">tabcmd</a></td></tr></tbody></table>

## 関連トピック

- [Tableau Desktop インターネット アクセス要件](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_proxy.htm)
- [ロード バランサーの追加](https://help.tableau.com/current/server-linux/ja-jp/distrib_lb.htm)