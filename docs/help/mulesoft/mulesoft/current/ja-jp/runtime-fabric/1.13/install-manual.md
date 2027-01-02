---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3c321a21571a257a8500ce55b4db164a8a8c1400f2763d84a000bd9c27453ef3
title: Runtime Fabric の手動インストール
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/1.13/install-manual.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-manual
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ad8255e2d323c71745ba261ae2fde79a5e8e3f4cd7bddbf9df88e7351d634c85
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "1.13"
latest: false
---
# Runtime Fabric の手動インストール

このトピックでは、データセンターでホストする VM に VM/ベアメタルの Anypoint Runtime Fabric を手動でインストールする方法について説明します。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-warning" title="Warning"></i>
</td>
<td class="content">
<div class="paragraph">
<p>VM/ベアメタルの Runtime Fabric をインストールする前に、​<a href="https://docs.mulesoft.com/jp/runtime-fabric/1.13/#shared-responsibility-for-on-premises-runtime-fabric" class="xref page">「VM/ベアメタルの Runtime Fabric の共有責任」</a>​を参照してください。インフラストラクチャがハードウェア、オペレーティングシステム、ネットワークの最小要件を満たしていない場合、VM/ベアメタルの Runtime Fabric は正常に動作しません。</p>
</div>
<div class="paragraph">
<p>組織の運用チーム、ネットワークチーム、セキュリティチームが関与する必要があります。​<a href="https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-prereqs" class="xref page">「Anypoint Runtime Fabric インストールの前提条件」</a>​を参照してください。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#始める前に)始める前に

インストールを開始する前に次の条件が満たされていることを確認します。

- [Runtime Manager で Runtime Fabric を作成](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-create-rtf-arm)​している。
- [「VM/ベアメタルの Anypoint Runtime Fabric インストールの前提条件」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-prereqs)​で示されているとおりに、必要なハードウェアがプロビジョニングされている。
- 必要なディスクが各 VM のブロックデバイスとしてリストされている。ディスクをマウントまたはフォーマットしないでください。
- [「VM/ベアメタルの Anypoint Runtime Fabric インストールの前提条件」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-prereqs)​で示されているとおりに、必要なポートが開いており、ホスト名が許可リストに追加されている。
- 環境で実行されているすべてのウイルス対策エージェント (McAfee など) が無効化されている。
- 負荷分散の要件を確認済みである。VM/ベアメタルの Runtime Fabric では、インバウンドロードバランサーは共有モードまたは専用モードで実行されます。
    
    - **\[Shared Mode (共有モード)\]**​ では、内部ロードバランサーの CPU コア数とメモリ量を指定できます。共有モードでは、内部ロードバランサーはコントローラーノード全体に分散されます。 **\[Shared Mode (共有モード)\]**​ はデフォルトの設定です。
    - **\[Dedicated Mode (専用モード)\]**​ では、すべての使用可能なリソースが内部ロードバランサー専用であることが指定されます。このため、CPU コア数およびメモリ量を選択することはできません。専用モードでは、内部ロードバランサーは専用の内部ロードバランサーノードにデプロイされます。
        
        詳細は、​[「Runtime Fabric の管理」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/manage-index)​を参照してください。

## [](#インストール中に実行される操作)インストール中に実行される操作

インストールでは各 VM で次のアクションが実行されます。

- 専用ディスクをフォーマットします。
- 専用ディスクを適切なパスにマウントします。
- iptables ルールを設定します。
- 必要なカーネルモジュールを有効にします。
- システムサービスを有効にして、再読み込みします。

## [](#mule-ライセンスキーの-base64-でのエンコード)Mule ライセンスキーの Base64 でのエンコード

Runtime Fabric をインストールするには、Mule ライセンスキーが Base64 でエンコードされている必要があります。ライセンスファイル (​`license.lic`​) をインストーラーノードにコピーします。

1. MuleSoft から提供された新しい Mule ​`.lic`​ ライセンスファイルを Base64 でエンコードします。
    
    - MacOS では、次のコマンドをターミナルで実行します。
        
        BASE64\_ENCODED\_LICENSE=$(base64 -b0 license.lic)
    - Unix では、次のコマンドを実行します。
        
        BASE64\_ENCODED\_LICENSE=$(base64 -w0 license.lic)
    - Windows では、次のいずれかを選択します。
        
        - base64 ツールが含まれる WSL または Cygwin シェルを使用し、上記の Unix コマンドを使用します。
        - Windows git (​`C:\Program Files\Git\usr\bin`​) と一緒に含まれている ​`base64.exe`​ プログラムを使用します。
        - 次の Powershell コマンドを使用します。
            
            $BASE64\_ENCODED\_LICENSE=\[convert\]::ToBase64String((Get-Content -path "license.lic" -Encoding byte))

### [](#windows)Windows

Windows でライセンスファイルをエンコードするには、シェルターミナルエミュレーター (cygwin など) や Unix ベースのコンピューターを使用して、次の手順を実行します。

1. 組織の Mule Enterprise ライセンスキーファイル (​`license.lic`​) を見つけ、必要に応じて Unix 環境に転送します。
2. 次のコマンドを実行して、ライセンスキーを Base64 でエンコードします。
    
    base64 -w0 license.lic

## [](#インストールスクリプトのダウンロード)インストールスクリプトのダウンロード

インストールでリーダーとして機能するコントローラー VM にスクリプト ZIP ファイルをダウンロードします。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>VM/ベアメタルの Runtime Fabric の特定のバージョンをインストールするには、インストール時にリーダーとして機能するコントローラー VM のパス ​<code>/opt/anypoint/runtimefabric/installer.tar.gz</code>​ にインストールパッケージを転送します。これは、Anypoint コントロールプレーンからの最新パッケージのダウンロードをスキップします。</p>
</div>
</td>
</tr>
</tbody></table>

1. Anypoint Platform にサインインし、\[Runtime Manager\] に移動します。
2. 左側のナビゲーションペインで、​**Runtime Fabric**​ を選択します。
3. 作成した Runtime Fabric をクリックします。その状態は \[Activating (有効化中)\] になっている必要があります。
4. **\[Download files (ファイルをダウンロード)\]**​ ボタンを右クリックし、\[Copy link location (リンクの場所をコピー)\] を選択します。
5. コントローラー VM にファイルをダウンロードします。
    
    1. コントローラー VM へのシェル (SSH セッション) を開きます。
    2. ファイル ​`curl -L {INSTALLER_URL} --output rtf-install-scripts.zip`​ をダウンロードします。
6. ダウンロードしたら、​`rtf-install-scripts.zip`​ ファイルを別のディレクトリに展開します。
    
    mkdir -p ./rtf-install-scripts && unzip rtf-install-scripts.zip -d ./rtf-install-scripts
    
    `rtf-install-scripts/`​ ディレクトリ内に、次を含む ​`manual`​ という名前のサブディレクトリがあります。
    
    - `generate-configs.sh`​: 各 VM の環境変数の生成に役立つスクリプト。
    - `README.md`​: インストールをサポートする手順を含むマークダウンファイル。

## [](#インストール用変数の生成とインストールスクリプトの実行)インストール用変数の生成とインストールスクリプトの実行

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-important" title="Important"></i>
</td>
<td class="content">
<div class="paragraph">
<p>インストールスクリプトは Bash シェルから実行する必要があります。</p>
</div>
</td>
</tr>
</tbody></table>

1. [インストールで必要な変数](#variables-to-define)​を理解します。
2. `./generate-configs.sh`​ スクリプトを使用して、VM ごとに環境変数を生成します。
3. 以下のコマンドをテキストエディターにコピーして、一重引用符内の各変数の値を入力します。必要に応じて、​[省略可能な変数](#optional-variables)​を追加して定義します。一般的な例は、アウトバウンドインターネット接続に HTTP プロキシが必要な場合です。
    
    RTF\_CONTROLLER\_IPS='' \\
    RTF\_WORKER\_IPS='' \\
    RTF\_DOCKER\_DEVICE='' \\
    RTF\_ETCD\_DEVICE='' \\
    RTF\_ACTIVATION\_DATA='' \\
    RTF\_MULE\_LICENSE='' \\
    ./generate-configs.sh
4. コントローラー VM でシェル/SSH を開き、展開したディレクトリから ​`manual`​ サブディレクトリに移動します。
5. テキストエディターからコマンドをコピーし、ターミナルに貼り付けて、コントローラー VM でコマンドを実行します。このスクリプトは、各 VM で実行する一連の手順とスクリプトを各 VM の IP アドレスで分類して出力します。出力された手順を表示するには、上へのスクロールが必要な場合があります。
    
    1. 各 VM でその IP アドレスに基づいてスニペットを実行し、必要な環境変数を適用します。
    2. 各 VM で ​`./scripts/init.sh`​ ファイルを ​`/opt/anypoint/runtimefabric`​ にコピーして、スクリプトが実行可能であることを確認します。以下のスクリプトは、現在の作業ディレクトリに、展開されたディレクトリ ​`rtf-install-scripts`​ が含まれることを前提とします。
        
        mkdir -p /opt/anypoint/runtimefabric && cp ./rtf-install-scripts/scripts/init.sh /opt/anypoint/runtimefabric/init.sh && chmod +x /opt/anypoint/runtimefabric/init.sh
6. コントローラー VM で特権モードで ​`init.sh`​ スクリプトを実行します。
    
    <table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p><code>init.sh</code>​ スクリプトを実行するには、ルート権限が必要です。</p>
</div>
</td>
</tr>
</tbody></table>
    
    sudo /opt/anypoint/runtimefabric/init.sh
7. インストールで事前チェックが完了するまで待機します。出力は「​**Execute preflight checks (事前チェックを実行)**​」メッセージを過ぎても継続し、チェックが合格したことを示す必要があります。
    
    ...
    Tue Aug 14 02:28:54 UTC Starting the installation
    Tue Aug 14 02:28:56 UTC Operation has been created
    Tue Aug 14 02:28:57 UTC Execute preflight checks
    Tue Aug 14 02:29:48 UTC Configure packages for all nodes
    Tue Aug 14 02:29:59 UTC Bootstrap all nodes
    ...
8. 他のすべての VM で特権モードで ​`init.sh`​ スクリプトを実行します。このステップは各 VM で同時に実行できます。
    
    sudo /opt/anypoint/runtimefabric/init.sh
9. インストールプロセスでエラーが発生した場合、エラーの解決方法を示すメッセージを出力してプロセスは終了します。多くの場合、1 つまたは複数の変数を有効な値に更新し、​`init.sh`​ スクリプトを再実行することで、エラーを解決できます。
    
    <table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>このステップにより、クラスターを形成するすべての VM に VM/ベアメタルの Runtime Fabric がインストールされます。完了するまでに 15 ～ 25 分以上かかることがあります。</p>
</div>
<div class="paragraph">
<p>インストールが正常に完了すると、ファイル ​<code>/opt/anypoint/runtimefabric/.state/init-complete</code>​ が作成されます。</p>
</div>
<div class="paragraph">
<p>内部ロードバランサーは、共有モードの場合はコントローラーノード全体に分散され、専用モードの場合は内部ロードバランサーノードにデプロイされます。</p>
</div>
</td>
</tr>
</tbody></table>

## [](#定義する変数)定義する変数

Rutime Fabric をインストールするには次の必須の変数を使用します。

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 1. 必須のインストール変数</caption>
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">パラメーター</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">例</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>RTF_CONTROLLER_IPS</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>空白で区切られた、コントローラー VM の IP アドレス。1 番目の IP アドレスは、インストールのリーダーである必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>"10.3.0.4 10.3.0.5 10.3.0.6"</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>RTF_WORKER_IPS</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>空白で区切られた、ワーカー VM の IP アドレス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>"10.3.0.11 10.3.0.12 10.3.0.13"</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>RTF_DOCKER_DEVICE</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロビジョニングされた 1000 IOPS をサポートする Docker 専用のディスクのブロックデバイスのフルパス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>/dev/xvdc</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>RTF_ETCD_DEVICE</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロビジョニングされた 3000 IOPS をサポートする etcd 専用のディスクのブロックデバイスのフルパス。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>/dev/xvdb</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>RTF_ACTIVATION_DATA</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>エンコードされた Runtime Fabric アクティベーションデータ。このデータにアクセスするには、Runtime Manager で Runtime Fabric を表示します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>NzdlMzU1YTktMzAxMC00OGE0LWJlMGQtMDdxxxx</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>RTF_MULE_LICENSE</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>組織の Mule Enterprise ライセンスキー (​<code>license.lic</code>​) を Base64 でエンコードしたコンテンツ。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>==ABCD12934…​</code></p>
</div></div></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ディスクへのブロックデバイスのパスを特定するには、VM で ​<code>lsblk</code>​ コマンドを使用します。 Mule ライセンスキーを Base64 でエンコードするには、上記の「Mule ライセンスキーの Base64 でのエンコード」の手順を参照してください。</td></tr></tbody></table>

### [](#省略可能な変数)省略可能な変数

次の変数は、組織の要件に基づいて定義できます。

<table class="tableblock frame-all grid-all stretch">
<caption class="title">Table 2. 省略可能なインストール変数</caption>
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">パラメーター</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">例</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>RTF_HTTP_PROXY</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アウトバウンド HTTP 要求を転送する HTTP プロキシサーバーのホスト名およびポート。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>http://1.1.1.1:80</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>RTF_MONITORING_PROXY</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>SOCKS5 プロキシサーバーがメトリクスとログを Anypoint Monitoring に転送するためのホスト名とポート、および省略可能なユーザー名とパスワード。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>socks5://user:pass@1.1.1.2:800</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>RTF_NO_PROXY</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロキシをバイパスする必要があるホストのカンマ区切りリスト。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>1.1.1.1,no-proxy.com</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>RTF_SERVICE_UID</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>各 Runtime Fabric サービスを実行するユーザー ID を表す整数。「planet」という名前のユーザーを作成するデフォルトの動作を上書きします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>1000</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>RTF_SERVICE_GID</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>各 Runtime Fabric サービスを実行するときに使用されるグループ ID を表す整数。「planet」という名前のグループを作成するデフォルトの動作を上書きします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>900</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>POD_NETWORK_CIDR</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>カスタムポッド CIDR ブロックをサポートします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>10.244.0.0/16</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>SERVICE_CIDR</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>カスタムサービス CIDR ブロックをサポートします。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>10.100.0.0/16</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>disable_selinux</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ホストのオペレーティングシステムで SELinux を無効化/有効化するブール変数。デフォルト値は ​<code>true</code>​ で、SELinux を無効にします。
 <br>
 <br>
ホストオペレーティングシステムが RHEL 8 の場合、インストールに失敗するため、​<code>false</code>​ に設定しないでください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>true</code></p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>RTF_PRIVATE_INTERFACE</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>非公開 IP アドレスがネットワークインターフェースから検出されることを許可します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>eth0</code></p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#インストールの進行状況の監視)インストールの進行状況の監視

`init.sh`​ スクリプトの実行時に ​`forground`​ パラメーターが渡された場合、インストールログがターミナルに出力されます。それ以外の場合、インストール中に進行状況を参照するには、各 VM の出力ログを確認します。

1. VM への別のシェル (SSH セッション) を開きます。
2. `/var/log/rtf-init.log`​ にある出力ログを確認します。
    
    tail -f /var/log/rtf-init.log

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">各 VM の同じログを確認して、その進行状況を参照できます。</td></tr></tbody></table>

インストールが正常に完了すると、ファイル ​`/opt/anypoint/runtimefabric/.state/init-complete`​ が作成されます。

## [](#オペレーションセンターへのアクセス)オペレーションセンターへのアクセス

インストールが正常に完了したら、オペレーションセンターにログインして Runtime Fabric インフラストラクチャの状況を表示します。オペレーションセンターへのアクセスとオペレーションセンターのユーザー名とパスワードの決定については、​[「Anypoint Runtime Fabric でのオペレーションセンターの使用」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/using-opscenter)​を参照してください。

## [](#一般的なエラー)一般的なエラー

インストールプロセスでエラーが発生した場合、エラーの解決方法を示すメッセージを出力してプロセスは終了します。多くの場合、​`/opt/anypoint/runtimefabric/env`​ ファイルの 1 つまたは複数の値を正しい値に更新し、​`init.sh`​ スクリプトを再実行することで、エラーを解決できます。

## [](#次のステップ)次のステップ

Anypoint Runtime Fabric にアプリケーションをデプロイする前に、次の手順を実行する必要があります。

- [Anypoint Runtime Fabric でのビジネスグループと環境の関連付け](https://docs.mulesoft.com/jp/runtime-fabric/1.13/associate-environments)
- [Anypoint Runtime Fabric でのインバウンドトラフィックの有効化](https://docs.mulesoft.com/jp/runtime-fabric/1.13/enable-inbound-traffic)
- [Runtime Fabric で使用されるプロキシの管理](https://docs.mulesoft.com/jp/runtime-fabric/1.13/manage-proxy)
- [Anypoint Runtime Fabric でのログ転送の設定](https://docs.mulesoft.com/jp/runtime-fabric/1.13/runtime-fabric-logs)
- [Anypoint Runtime Fabric でのアラートの設定](https://docs.mulesoft.com/jp/runtime-fabric/1.13/configure-alerting)