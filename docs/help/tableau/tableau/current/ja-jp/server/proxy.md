---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef2a026836a2ad847907f078676b893dc31186b821714bfb77abdaa1946de9cf
title: Tableau Server のプロキシとロード バランサーの設定
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/proxy.md
canonical_url: https://help.tableau.com/current/server/ja-jp/proxy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 64af55c4f5cacffe9487969bdeffbea2fcb21e72a3b4eb1e12d69e4926c9b4c4
description: Configure forward proxies, reverse proxies, and load balancers for Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server のプロキシとロード バランサーの設定

多くの企業において、Tableau Server はインターネットと通信する必要があります。Tableau Server は保護された内部ネットワーク内で動作するように設計されました。Tableau Server をインターネット上や DMZ で直接設定しないでください。お使いのネットワークとインターネットとの間の通信は、プロキシ サーバーを使用して仲介するようお勧めします。フォワード プロキシ サーバーは、ネットワーク内部からインターネット上のターゲットへのトラフィックを仲介します。リバース プロキシ サーバーとロード バランサーは、インターネットからネットワーク内のターゲットへのトラフィックを仲介します。

## 誰がこの記事を読むべきか

この記事は、ネットワーク、ロード バランサー、ゲートウェイ プロキシの一般的なソリューションの経験がある IT プロフェッショナル向けです。この記事では、Tableau でいつ、どのようにインターネット アクセスが必要になるかを説明し、インターネットとのアクセスにプロキシ サーバーとロード バランサーを使用できるように、ご利用のネットワークと Tableau を設定する方法について説明します。多くのサード パーティ プロキシ ソリューションを使用できるので、この記事のいくらかのコンテンツは必然と一般的なものになります。

プロキシ サーバーを構成する前に、[インターネットとの通信](https://help.tableau.com/current/server/ja-jp/plan_network.htm)を参照してください。

## フォワード プロキシ サーバーの構成

Tableau Server からインターネットへの通信を有効にするには、フォワード プロキシ サーバーの背後で Tableau Server を展開します。Tableau Server がインターネットへのアクセスを必要とする場合、要求を直接インターネットに送ることはしません。代わりに、フォワード プロキシに要求を送ることで、要求が転送されます。フォワード プロキシは、管理者がインターネットへのトラフィックで、ロード バランシング、サイトへのアクセスのブロックなどのタスクを管理するのをサポートします。

フォワード プロキシを使用する場合、トラフィックをフォワード プロキシに送るために、ネットワーク内で Tableau Server を実行するコンピューターを構成する必要があります。Tableau Server では、パススルー認証または手動プロキシ認証はサポートされていません。

フォワード プロキシ ソリューションで OpenID 認証を実行している場合は、追加の構成が必要です。「[フォワード プロキシで動作するように OpenID を構成する](https://help.tableau.com/current/server/ja-jp/openid_auth_server_config.htm#Configur)」を参照してください。

### フォワード プロキシを使用するための Tableau Server on Windows の構成

Tableau Server コンピューターのインターネット オプションを構成する手順は、会社を説明する次のシナリオのいずれに該当するかによって異なります。

- **組織でフォワード プロキシ ソリューションを使用していない**。組織でプロキシ ソリューションを実行しておらず、Tableau Server をインストールするコンピューターがインターネットに通信できる場合は、次の手順に従う必要はありません。
- プロキシ ソリューションが展開されていて、自動構成ファイルが接続設定を定義している。組織がインターネット接続情報を指定するために自動構成ファイル (PAC や `.ins` ファイルなど) を使用している場合、Windows の \[LAN (Local Area Network) 設定\] ダイアログ ボックスで情報を使用できます。詳細は Microsoft サポートサイトの [『ブラウザー設定の自動検出と構成の有効化』](https://technet.microsoft.com/ja-jp/library/bb496465.aspx) を参照してください。
- **プロキシ ソリューションが展開されていて、自動構成ファイルで接続設定を定義していない。**このシナリオの場合、プロキシ サーバーへの接続が実行ユーザー アカウントのセキュリティ コンテキストで実行されるように、Tableau Server を実行している Windows コンピューターの LAN 設定を構成する必要があります。また、`localhost` や、その他の内部 Tableau Server インスタンスを例外として構成する必要があります。

次の手順は、Tableau Server が Windows サーバー上で稼働している場合の最後のシナリオの手順である、自動設定ファイルを使用しないプロキシ ソリューションを示しています。

**注:** Tableau Server の分散インストールを使用している場合は、初期サーバー ノードや追加する各ノードで次の手順を実行してください。

#### ステップ 1: 実行サービス アカウントのローカル管理者グループへの追加

この手順を実行するには、Tableau Server コンピューターに実行サービス アカウントとしてログオンする必要があります。既定では、実行サービス アカウントに「ローカルでログオン」ポリシーは適用されません。そのため、一時的に、実行サービス アカウントをローカル管理者グループに追加する必要があります。

Tableau Server をまだコンピューターにインストールしていない場合は、[実行サービス アカウントの変更](https://help.tableau.com/current/server/ja-jp/runas_acct.htm)を参照してください。既に Tableau Server をインストールし、実行サービス アカウントを構成しているなら、TSM Web UI にサインインすることによって実行サービス アカウント名を特定することができます。Tableau Server 実行サービス アカウントは、\[構成\] ウィンドウの \[セキュリティ\] タブに一覧表示されます。[Tableau サービス マネージャーの Web UI へのサインイン](https://help.tableau.com/current/server/ja-jp/sign_in_tsm.htm)を参照してください。

Microsoft Web サイトの[「メンバーをローカル グループに追加する」](https://technet.microsoft.com/ja-jp/library/cc739265\(v=ws.10\).aspx)の手順を使用して、実行サービス アカウントをローカル管理者グループに追加します。フォワード プロキシ情報を構成し終えたなら、ローカル管理者グループから実行サービス アカウントを削除します。

#### ステップ 2: Windows LAN 設定でのプロキシ サーバーの構成

1. 実行サービス アカウントを使用して、Tableau Server がインストールされているか、インストールする予定のコンピューターにログオンします。
2. \[ローカル エリア ネットワーク (LAN) 設定\] ダイアログ ボックスを開きます。(このダイアログ ボックスにすばやく到達する方法は、Windows の \[スタート\] メニューから `Internet Options` を検索することです。\[インターネット プロパティ\] ダイアログ ボックスで、\[接続\] タブをクリックし、\[LAN 設定\] をクリックします)。
3. \[プロキシ サーバー\] の下で、\[LAN にプロキシ サーバーを使用する\] を選択して、プロキシ サーバーのアドレスとポートを入力し、\[ローカル アドレスにはプロキシ サーバーを使用しない\] を選択します。

![ローカル エリア ネットワークを設定するためのオプションを含むダイアログ。](/tableau/current/ja-jp/server/ja-jp/Img/proxy_forward_ie_lan_settings_config.png)

このダイアログ ボックスを開いたまま、次の手順を続行します。

#### ステップ 3: プロキシ サーバーの回避に例外を追加する

このプロキシ構成に例外を追加することで、ローカル Tableau Server クラスター内の通信すべて (今および後に持つ場合)、プロキシ サーバーに送られないことが保証されます。

1. \[LAN の設定\] ダイアログ ボックスで \[詳細\] をクリックします。(このボタンは、LAN でプロキシ サーバーを使用するためのオプションが選択された場合のみ使用可能です)。
2. \[プロキシ設定\] ダイアログ ボックスで、\[例外\] フィールドに以下を入力します。
    
    - `localhost`
    - 同じクラスター内にある他の Tableau Server コンピューターのサーバー ホスト名と IP アドレスを入力します。
    
    アイテムを区切るには、セミコロンを使用します。
3. \[プロキシ設定\] ダイアログ ボックスと \[LAN (Local Area Network) 設定\] ダイアログ ボックスを閉じます。
4. \[インターネットのプロパティ\] ダイアログ ボックスで \[OK\] をクリックして、設定を適用します。

コンピューターにログオンしたまま、次の手順を続行します。

#### ステップ 4: プロキシ設定が Windows 環境変数と競合しないことを確認する

一部の組織ではフォワード プロキシ設定をWindows オペレーティング システムの環境変数として構成します。そのような設定が Tableau Server を実行中のコンピューター上で構成された場合、ここで完成させた構成と対立しないことを検証しなくてはなりません。

Tableau Server で ATR ライセンス発行が有効になっている場合、この検証は重要です。Tableau Server バージョン 2021.4 以降、ATR ライセンス発行は既定で有効になっています。

1. Tableau Server を実行中のコンピューター上で、検索ボックスに「高度なシステム設定」を入力して Enter をクリックし、**\[システム プロパティ\]** ボックスを開きます。
2. **\[Advanced (詳細)\]** タブで、**\[環境変数\]** をクリックします。
3. **\[システム変数\]** フィールドの内容をスクロールします。
    
    `http_proxy` または `https_proxy` が指定されている場合、その値がこの前の手順で構成したプロキシ サーバーのアドレスと対立していないことを確認してください。
    
    - 既存の設定が対立しない場合は、「ステップ 5: プロキシ構成をテストする」に進んでください。
    - 既存の設定が競合している場合は、`no_proxy` という名前で新しい変数を作成し、
        
        - ホスト名、
        - IP アドレス
        
        例: `localhost,192.168.0.10`詳細については Microsoft MSDN の記事、[「環境変数の設定」](https://msdn.microsoft.com/ja-jp/library/hh272656\(v=vs.120\).aspx)を参照してください。
4. **\[OK\]** をクリックします。

#### ステップ 5: WinHTTP のプロキシ設定が Windows の LAN 設定と競合しないことを確認する

Server ATR が有効な場合 (Tableau Server 2021.4 以降では既定で有効)、WinHTTP プロキシが Windows LAN 設定と競合しないように構成されていることを確認します。

1. 実行サービス アカウントを使用して、Tableau Server がインストールされているか、インストールする予定のコンピューターにログオンします。
2. コマンド プロンプトを開き、次のコマンドを使用して現在の構成を確認します。
    
    `netsh winhttp show proxy`
3. 以下のいずれかの方法で、WinHTTP 用のプロキシを構成します。
    
    - Windows の LAN 設定から構成をインポートする場合は、次のコマンドを使用します。
        
        `netsh winhttp import proxy source=ie`
    - WinHTTP プロキシを別に構成する場合は、次のコマンドを使用します。
        
        `netsh winhttp set proxy _<proxy server>__<proxy bypass list>_`
    
    詳細については、Microsoft Web サイトで「[デバイス プロキシとインターネット接続の設定を構成する](https://docs.microsoft.com/ja-jp/microsoft-365/security/defender-endpoint/configure-proxy-internet?view=o365-worldwide#configure-the-proxy-server-manually-using-netsh-command)」を参照してください。
4. Windows の他のプロキシ構成と競合していないことを確認します。

#### ステップ 6: プロキシ構成をテストする

新しい構成をテストするには、Tableau Server コンピューターに実行サービス アカウントとしてログインしている間に、Web ブラウザーを開いて次の Tableau URL をテストしてください。

[`https://mapsconfig.tableau.com/v1/config.json`](https://mapsconfig.tableau.com/v1/config.json)[`https://api.mapbox.com/`](https://api.mapbox.com/) では、json ファイルのダウンロードを求めるメッセージが表示されます。

#### ステップ 7: 実行サービス アカウントをローカル管理者グループから削除する

プロキシ設定をテストした後、実行サービス アカウントをローカル管理者グループから削除します。実行サービス アカウントを管理者グループに残しておくと、実行サービス アカウントのパーミッションが強化され、セキュリティ リスクとなります。

すべての変更を確実に実装するために、Tableau Server を再起動します。

## サーバー クラッシュ レポーター

組織でプロキシ サーバーを使用してインターネットに接続する場合は、Tableau Server のクラッシュ レポーターでプロキシを使用するように構成する必要があります。Tableau Server でプロキシを使用するように既に構成している場合でも、別途、サーバー クラッシュ レポーターも構成する必要があります。サーバー クラッシュ レポーターでプロキシを構成するには、[サーバー クラッシュ レポーターの構成](https://help.tableau.com/current/server/ja-jp/crashdata_server_config_keys.htm)を参照してください。

## リバース プロキシとロード バランサーが Tableau Server と連携するしくみ

リバース プロキシとロード バランサーは、外部 (インターネット) のクライアントから要求を受信し、Tableau Server に転送するサーバーです。これらのソリューションは、特定の Tableau Server の個別 IP アドレスをインターネットに公開しなくても、Tableau Server をインターネットで使用可能にします。また、社外のユーザーがアクセスできる場所にデータを格納しないよう、認証デバイスおよびパススルー デバイスとして動作させます。PCI や、HIPAA、SOX などのさまざまなプライバシー規制の対象となる組織にとって、この要件が重要となる場合があります。

次の図は、リバース プロキシやロード バランサー (LB) を使用するように設定されている Tableau Server に対し、クライアントが要求を行った場合の通信パスを示しています。

![コンピューター、クラウド、サーバー間のデータフローの図。](/tableau/current/ja-jp/server/ja-jp/Img/everybody_client_access_reverse_proxy.PNG)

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
- Tableau Desktop では、トラフィックが最終認証のために Tableau Server にルーティングされる前に、認証モジュールがリバース プロキシで事前認証を実行している場合、リバース プロキシを使用した認証がサポートされます。詳細については、「_企業環境への Tableau Server 導入ガイド_」の「[パート 5 - Web 層の構成](https://help.tableau.com/current/guides/enterprise-deployment/ja-jp/edg_part5.htm)」および「[Independent Gateway を使用した認証モジュールの構成](https://help.tableau.com/current/server/ja-jp/server_tsig_configure_auth_mod.htm)」を参照してください。

組織が Active Directory で認証している場合:

- 自動ログオン (SSPI) を有効にした Active Directory はリバース プロキシではサポートされません。
- Tableau Server を Kerberos 用に構成する前に、Tableau Server をリバース プロキシ用に構成する必要があります。詳細については、[Kerberos の構成](https://help.tableau.com/current/server/ja-jp/config_kerberos.htm)を参照してください。

## リバース プロキシ サーバーやロード バランサーと連携させるための Tableau Server の設定

Tableau Server を構成する前に、プロキシ サーバー構成に関する次の情報を収集する必要があります。Tableau Server を構成するには、`tsm configuration set` コマンドを使用します。収集する必要のある情報は、`tsm` 実行の際に必要となるオプションに対応します。

以下の tsm オプションの大半も、ロード バランサーの背後で動作する Tableau Server 展開を設定するために使用できます。詳細については、[ロード バランサーの追加](https://help.tableau.com/current/server/ja-jp/distrib_lb.htm)を参照してください。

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
    
    `tsm configuration set -k gateway.public.host -v "_name_"`
    
    たとえば、ブラウザーに `https://tableau.example.com` と入力して Tableau Server に到達した場合、次のコマンドを入力します。
    
    `tsm configuration set -k gateway.public.host -v "tableau.example.com"`
2. 次のコマンドを入力して、プロキシ サーバーや LB のアドレスまたは CNAME を設定します。ここで、`server_address` は IPv4 アドレスまたは CNAME 値です。
    
    `tsm configuration set -k gateway.trusted -v "_server_ip_address_"`
    
    組織が複数のプロキシ サーバーや LB を使用している場合は、複数の IPv4 アドレスをコンマで区切りながら入力します。IP 範囲はサポートされていません。Tableau Server のスタート アップと初期化を改善するために、`gateway.trusted` のエントリー数を最小限に抑えます。
3. 次のコマンドを入力し、完全修飾ドメイン名や非完全修飾ドメイン名、別名など、プロキシ サーバーや LB の代替名を指定します。名前が複数ある場合は、名前をコンマで区切ります。
    
    `tsm configuration set -k gateway.trusted_hosts -v "_name1_, _name2_, _name3_"`
    
    例:
    
    `tsm configuration set -k gateway.trusted_hosts -v "proxy1.example.com, proxy1, ftp.example.com, www.example.com"`
4. プロキシ サーバーがインターネットとの通信に SSL を使用している場合、次のコマンドを実行します。これは、リバース プロキシ サーバーがポート 80 の代わりにポート 443 を使っていることを Tableau に伝えます。
    
    `tsm configuration set -k gateway.public.port -v 443`
    
    **注**: プロキシ サーバーが Tableau Server との通信に SSL を使用している場合、Tableau Server で SSL を設定して有効化する必要があります。
5. 次のコマンドを入力し、構成の変更をコミットします。
    
    `tsm pending-changes apply`
    
    保留中の変更にサーバーの再起動が必要な場合は、`pending-changes apply` コマンドの実行時に、再起動が行われることを知らせるメッセージが表示されます。このメッセージはサーバーが停止していても表示されますが、その場合には再起動は行われません。`--ignore-prompt` オプションを使用してメッセージが表示されないようにできますが、そのようにしても再起動に関する動作が変わることはありません。変更に再起動が必要ない場合は、メッセージなしで変更が適用されます。詳細については、[tsm pending-changes apply](https://help.tableau.com/current/server/ja-jp/cli_pending-changes.htm#pending-changes-apply)を参照してください。

## Tableau Server と連携させるためのリバース プロキシ サーバーやロード バランサーの設定

クライアントがリバース プロキシやロード バランサーを通して Tableau Server にアクセスする場合、特定のメッセージ ヘッダーを保持 (または追加) する必要があります。具体的には、メッセージ チェーン内のすべてのサーバーを `gateway.trusted` および `gateway.trusted_hosts` の設定で示す必要があります。

次の図はシングル ホップのメッセージ チェーン用のヘッダー例を表しています。ここでは、プロキシ サーバーが直接 Tableau Server と通信しています。

![プロキシ経由でクライアントから Tableau へのデータ フローを示す図。](/tableau/current/ja-jp/server/ja-jp/Img/everybody_client_access_config.png)

次の図はマルチ ホップのメッセージ チェーン用のヘッダー例を示しています。ここでは、メッセージが Tableau Server に接続する前に 2 つのプロキシ サーバーを横断しています。

![2 つのプロキシを経由してクライアントからサーバーに渡されるヘッダーの図。](/tableau/current/ja-jp/server/ja-jp/Img/proxy_reverse_headers.png)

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
- [ロード バランサーの追加](https://help.tableau.com/current/server/ja-jp/distrib_lb.htm)