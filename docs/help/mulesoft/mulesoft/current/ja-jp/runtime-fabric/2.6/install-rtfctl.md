---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8f328bf9c374c3bab81b189ba54cfde47c658e3764e437062b40df9674a79bbe
title: Runtime Fabric コマンドラインツールの使用
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/2.6/install-rtfctl.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/2.6/install-rtfctl
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ef7095591a45c4cfdd5f13455ab74420c3e070ab276611381368d1df02226206
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "2.6"
latest: false
---
# Runtime Fabric コマンドラインツールの使用

Runtime Fabric をローカルで管理するには、​`rtfctl`​ コマンドラインツールをインストールして使用します。​`rtfctl`​ ツールでは次のアクションがサポートされています。

- Runtime Fabric の状況を取得する。
- 実行中のアプリケーションのヒープダンプまたはスレッドダンプを実行する。
- 実行中のアプリケーションのメモリ使用量を表示する。
- プロキシ設定を管理する。
- セキュアプロパティを管理する。
- Mule ライセンスを管理する。
- アラート送信者メールアドレスを管理します。

デフォルトの名前空間 (rtf) を使用している場合は、追加のフラグ ​`--namespace <rtf_namespace>`​ を指定する必要はありません。このフラグは rtfctl バージョン 0.4.1 以降のみで導入されています。

## [](#install-rtfctl)rtfctl のインストール

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-important" title="Important"></i>
</td>
<td class="content">
<div class="paragraph">
<p>このセクション内のタスクは、IT 管理者が実行する必要があります。</p>
</div>
<div class="paragraph">
<p>AKS 用に Runtime Fabric を使用していて、AKS で管理される Azure AD インテグレーションが有効になっている場合、次のコマンドで rtfctl コマンドを実行するために必要なログイン情報が返されます。</p>
</div>
<div class="paragraph">
<p><code>az aks get-credentials --name &lt;NAME&gt; --resource-group &lt;RESOURCE_GROUP&gt; --admin</code></p>
</div>
</td>
</tr>
</tbody></table>

1. `rtfctl`​ コマンドラインツールをダウンロードします。
    
    `rtfctl`​ は、Windows、MacOS (Darwin)、および Linux でサポートされています。適切な方法を選択してください。
    
    - Windows
        
        curl -L https://anypoint.mulesoft.com/runtimefabric/api/download/rtfctl-windows/latest -o rtfctl.exe
    - MacOS (Darwin)
        
        curl -L https://anypoint.mulesoft.com/runtimefabric/api/download/rtfctl-darwin/latest -o rtfctl
    - Linux
        
        curl -L https://anypoint.mulesoft.com/runtimefabric/api/download/rtfctl/latest -o rtfctl
2. `rtfctl`​ コマンドラインツールのファイル権限を変更します。
    
    chmod +x rtfctl

### [](#コマンドの実行)コマンドの実行

[「Organizing Cluster Access Using kubeconfig Files (kubeconfig を使用したクラスターアクセスの整理)」](https://kubernetes.io/docs/concepts/configuration/organize-cluster-access-kubeconfig/)​で説明されているように ​`rtfctl`​ コマンドラインツールで kubeconfig ファイルがコンシュームされます。この方法を使用して、管理するクラスターを設定します。​`rtfctl`​ バイナリが現在の作業ディレクトリとユーザーの ​`$PATH`​ に存在することを確認します。

- 特権ユーザーとして ​`rtfctl`​ コマンドを実行します。
- サポートされているすべてのコマンドのリストを表示するには、​`rtfctl -h`​ を実行します。
- 特定のコマンドの詳細については、​`rtfctl <command> -h`​ を実行します。

### [](#プロキシ設定の確認)プロキシ設定の確認

コマンドを実行すると、​`rtfctl`​ は環境にプロキシ設定があるかどうかを確認します。このツールは ​`NO_PROXY`​ キー (大文字) を探して、​`NO_PROXY`​ が使用されていない場合は ​`no_proxy`​ キー (小文字) を受け入れます。両方のキーがある場合、​`rtfctl`​ は ​`NO_PROXY`​ を使用します。​`rtfctl`​ ツールは、プロキシ設定に従うようにローカルの Kubernetes コンテキスト内でキーを設定します。

## [](#configure-rtfctl)Runtime Fabric を設定するコマンド

Runtime Fabric を設定するには次のコマンドを使用します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コマンド</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#apply"><code>apply</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Fabric 設定に変更を適用する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#update"><code>update</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>rtfctl を更新する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#wait"><code>wait</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Fabric コンポーネントが準備完了になるのを待機する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#renew"><code>renew-expired-client-cert</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>事前ダウンロード済みパッケージを使用して期限切れのクライアント証明書を更新する</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#apply)`apply`

Runtime Fabric 設定に変更を適用します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content"><code>rtfcl apply</code>​ と一緒に値を使用しても、OpenShift では機能しません。OpenShift コンソールで値を更新する必要があります。</td></tr></tbody></table>

- HTTP プロキシ設定を適用する
    
    rtfctl apply http-proxy http://<host>:<port> --namespace <rtf\_namespace>
- プロキシをバイパスするホスト名を指定して HTTP プロキシ設定を適用する
    
    rtfctl apply http-proxy http://<host>:<port> --no-proxy "DOMAIN1.com,DOMAIN2.com" --namespace <rtf\_namespace>
- 認証を使用して HTTP プロキシ設定を適用する
    
    rtfctl apply http-proxy http://<username>:<password>@<host>:<port> --namespace <rtf\_namespace>
- HTTP プロキシ設定をクリアする
    
    rtfctl apply http-proxy "" --no-proxy "" --namespace <rtf\_namespace>
- セキュアプロパティを適用する
    
    rtfctl apply secure-property --key <key> --value <value> --app-namespace <app\_namespace> --namespace <rtf\_namespace>
- ホストノードにシステム設定を適用する
    
    rtfctl apply system-configuration
- 最新のスクリプトをダウンロードせずにホストノードにシステム設定を適用する
    
    rtfctl apply system-configuration --skip-download
- Mule ライセンスを適用する
    
    rtfctl apply mule-license <base64\_encoded\_license> --namespace <rtf\_namespace>
    
    Runtime Fabric が Helm を介してインストールされている場合、Helm 値の ​`mule-license`​ プロパティを更新する必要があります。
- 監視プロキシを適用する
    
    rtfctl apply monitoring-proxy http://<host>:<port> --namespace <rtf\_namespace>
- 監視プロキシ設定をクリアする
    
    rtfctl apply monitoring-proxy "" --namespace <rtf\_namespace>

### [](#update)`update`

`rtfctl`​ を更新します。

- US コントロールプレーンから更新する
    
    rtfctl update
- EU コントロールプレーンから ​`rtfctl`​ を更新する
    
    rtfctl update --host eu1.anypoint.mulesoft.com

### [](#wait)`wait`

Runtime Fabric コンポーネントが準備完了になるのを待機する

- 待機する秒数を指定する

rtfctl wait <value\_in\_seconds> --namespace <rtf\_namespace>

- 待機をタイムアウトするまでの秒数を指定する (デフォルトは 600 秒)

rtfctl wait --timeout <value\_in\_seconds> --namespace <rtf\_namespace>

### [](#renew)`renew`

事前ダウンロード済みパッケージを使用して期限切れのクライアント証明書を更新する

rtfctl renew-expired-client-cert <cert-bundle-filename>

## [](#runtime-fabric-のインストールとアップグレードを行うコマンド)Runtime Fabric のインストールとアップグレードを行うコマンド

Runtime Fabric のインストールやアップグレード、またはバックアップや復元を実行するときには次のコマンドを使用します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コマンド</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#install"><code>install</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Fabric をインストールする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#backup"><code>backup</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ローカルの Runtime Fabric の状態をバックアップする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#restore"><code>restore</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ローカルの Runtime Fabric の状態をバックアップから復元する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#validate"><code>validate</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Fabric インストールのクラスターを検証する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#version"><code>version</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Fabric のバージョン情報を表示する</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#install)`install`

- Runtime Fabric をインストールする

rtfctl install <activation\_data>

- Docker イメージレジストリ URL およびシークレットを上書きする
    
    rtfctl install <activation\_data> --image-pull-registry <string>  --image-pull-secret <string>

### [](#backup)`backup`

ローカルの Runtime Fabric の状態をバックアップします。

rtfctl backup <backup\_file\_name>.tar.gz --namespace <rtf\_namespace>

### [](#restore)`restore`

ローカルの Runtime Fabric の状態をバックアップから復元します。

rtfctl restore <backup\_file\_name>.tar.gz --namespace <rtf\_namespace>

### [](#validate)`validate`

Runtime Fabric インストールのクラスターを検証します。

- 検証チェックを実行する
    
    rtfctl validate <activation\_data>
- 検証チェックを実行し、プロキシ設定を含む ​`fabric.tf`​ 設定ファイルを渡す
    
    rtfctl validate -f <path\_to\_settings\_file>
    
    プロキシを使用してインストールを検証するには、​`settings`​ ファイル内でプロキシ設定を指定する必要があります。

MULE\_LICENSE=<your-mule-license>
ACTIVATION\_DATA=<activation\_data>
HTTP\_PROXY=http://<proxy\_domain>.com:<port>

- Docker イメージレジストリ URL およびシークレットを上書きする
    
    rtfctl validate <activation\_data> --image-pull-registry <string> --image-pull-secret <string>

### [](#version)`version`

Runtime Fabric のバージョン情報を表示する

rtfctl version --namespace <rtf\_namespace>

## [](#manage-rtfctl-apps)Runtime Fabric 上のアプリケーションを管理するコマンド

Runtime Fabric にデプロイされたアプリケーションを管理するには次のコマンドを使用します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コマンド</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#delete"><code>delete</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>セキュアプロパティを削除する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#describe"><code>describe</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションの詳細を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#disk"><code>disk</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションのディスク使用量を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#memory"><code>memory</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ポッド内の JVM メモリ使用量を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#package"><code>package</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションのデバッグ情報パッケージを作成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#restart"><code>restart</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションを再起動する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#heapdump"><code>heapdump</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JVM ヒープダンプを取得する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#threaddump"><code>threaddump</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JVM スレッドダンプを取得する</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#delete)`delete`

セキュアプロパティを削除する

rtfctl delete secure-property <sample\_key> -n <app\_namespace>

### [](#describe)`describe`

特定の名前空間でのアプリケーションの詳細を表示する

rtfctl describe apps <app\_name> --namespace <rtf\_namespace>

rtfctl describe apps <app\_name> --app-namespace <app\_namespace> --namespace <rtf\_namespace>

### [](#disk)`disk`

アプリケーションのディスク使用量を表示する

- デフォルトである最初のレプリカを使用してアプリケーションのディスク使用量を表示する
    
    rtfctl disk <app\_name> --app-namespace <app\_namespace> --namespace <rtf\_namespace>
- 特定のレプリカを使用してアプリケーションのディスク使用量を表示する
    
    rtfctl disk <app\_name> --details --pod <replica\_name> --app-namespace <app\_namespace> --namespace <rtf\_namespace>

### [](#memory)`memory`

ポッド内の JVM メモリ使用量を表示する

- 各レプリカの JVM メモリを取得する
    
    rtfctl memory <app\_name> --app-namespace <app\_namespace> --namespace <rtf\_namespace>
- 特定のレプリカの JVM メモリを取得する
    
    rtfctl memory <app\_name> --pod <replica\_name> --app-namespace <app\_namespace> --namespace <rtf\_namespace>

### [](#package)`package`

アプリケーションのデバッグ情報パッケージを作成する

- デフォルトである最初のポッドを使用してアプリケーションのパッケージを作成する
    
    rtfctl package <app\_name> <application\_package\_filename> --app-namespace <app\_namespace> --namespace <rtf\_namespace>
- アプリケーション、ポリシー、​`.mule`​ ディレクトリを含むアプリケーションのパッケージを作成する
    
    rtfctl package <app\_name> <application\_package\_filename> --apps --policies --dotmule --app-namespace <app\_namespace> --namespace <rtf\_namespace>
- ヒープダンプを含むアプリケーションのパッケージを作成する
    
    rtfctl package <app\_name> <application\_package\_filename> --heap-dump --app-namespace <app\_namespace> --namespace <rtf\_namespace>

### [](#restart)`restart`

アプリケーションを再起動する

rtfctl restart <app\_name> --app-namespace <app\_namespace> --namespace <rtf\_namespace>

### [](#heapdump)`heapdump`

JVM ヒープダンプをトリガーします。

- デフォルトである最初のレプリカを使用してアプリケーションの JVM ヒープダンプを実行し、​`` `/tmp/dump.hprof ``​ として保存する
    
    rtfctl heapdump <app\_name> <destination\_path> --app-namespace <app\_namespace> --namespace <rtf\_namespace>
- 特定のレプリカを使用してアプリケーションの JVM ヒープダンプを実行し、​`/tmp/dump.hprof`​ として保存する
    
    rtfctl heapdump <app\_name> <destination\_path> --pod <replica\_name> --app-namespace <app\_namespace> --namespace <rtf\_namespace>

### [](#threaddump)`threaddump`

JVM スレッドダンプをトリガーします。

- デフォルトである最初のレプリカを使用してアプリケーションの JVM スレッドダンプを実行する
    
    rtfctl threaddump <app\_name> --app-namespace <app\_namespace> --namespace <rtf\_namespace>
- 特定のレプリカを使用してアプリケーションの JVM スレッドダンプを実行する
    
    rtfctl threaddump <app\_name> --pod <replica\_name> --app-namespace <app\_namespace> --namespace <rtf\_namespace>

## [](#troubleshooting-rtfctl)Runtime Fabric のトラブルシューティングを行うコマンド

Runtime Fabric のトラブルシューティングを行うには次のコマンドを使用します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コマンド</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#get"><code>get</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>1 つ以上のリソースを表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#ping"><code>ping</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ネットワーク接続をテストする</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#report"><code>report</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>診断レポートを生成する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#status"><code>status</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Fabric の状況を表示する</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><a href="#test"><code>test</code></a></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Fabric コントロールプレーンへのアウトバウンドネットワーク接続を検証する</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#get)`get`

1 つ以上のリソースを表示する

- すべての環境のすべてのアプリケーションのリストを出力する
    
    rtfctl get apps --namespace <rtf\_namespace>
- 特定の環境のすべてのアプリケーションのリストを出力する
    
    rtfctl get apps --app-namespace <app\_namespace> --namespace <rtf\_namespace>
- HTTP プロキシ設定を表示する
    
    rtfctl get http-proxy --namespace <rtf\_namespace>
- 監視プロキシ設定を表示する
    
    rtfctl get monitoring-proxy --namespace <rtf\_namespace>
- セキュアプロパティを表示する
    
    rtfctl get secure-properties --app-namespace <app\_namespace> --namespace <rtf\_namespace>
- Mule ライセンスを表示する
    
    rtfctl get mule-license --namespace <rtf\_namespace>
- Runtime Fabric レジストリのログイン情報を表示する
    
    rtfctl get registry-credentials <activation\_data>

### [](#ping)`ping`

ネットワーク接続をテストする

- デフォルトである最初のレプリカを使用してアプリケーション内部から example.com に ping する
    
    rtfctl ping <app\_name> <host\_or\_ip\_address> --app-namespace <app\_namespace> --namespace <rtf\_namespace>
- デフォルトである最初のレプリカを使用してアプリケーション内部からポート ​`12345`​ 上で example.com への接続を試みる
    
    rtfctl ping <app\_name> <host\_or\_ip\_address> --port <port> --app-namespace <app\_namespace> --namespace <rtf\_namespace>

### [](#report)`report`

`rtf-report.tar.gz`​ に診断レポートを生成する

rtfctl report --namespace <rtf\_namespace>

並列で実行されるタスクの数を制御する ​`workers`​ フラグを使用して、rtfctl report タスクを並列で実行します。デフォルト値は 10 です。

rtfctl report --workers <num\_of\_workers>

`rtfctl report`​ と ​`--use-fast-compression`​ フラグによって生成される tarball の圧縮を高速化します。デフォルト値は false です。

rtfctl report --use-fast-compression=true

`--namespaces`​ フラグを使用して、インストールの名前空間の他にレポートに含めるアプリケーションの名前空間を選択します。このフラグにより、レポートに含める内容が制御され、選択した名前空間のみがレポートされる場合は収集が高速化される可能性があります。

  # Reports rtf installation default namespace (rtf)
  rtfctl report
  # Reports only <rtf\_namespace>
  rtfctl report -n <rtf\_namespace>
  # Reports for <app\_namespace\_1> and <app\_namespace\_2> application namespaces that belong to <rtf\_namespace>
  rtfctl report -n <rtf\_namespace> --app-namespaces <app\_namespace\_1>,<app\_namespace\_2>
  rtfctl report -n <rtf\_namespace> --app-namespaces <app\_namespace\_1> --app-namespaces <app\_namespace\_2>
  # Report for all application namespaces that belong to <rtf\_namespace>
  rtfctl report -n <rtf\_namespace> --app-namespaces all

カスタムリリース名を使用したインストールをサポートするには、Helm リリースの名前を指定します。

rtfctl report --release-name <agentReleaseName>

### [](#status)`status`

Runtime Fabric の状況を表示する

- JSON で状況出力を表示する
    
    rtfctl status --output json --namespace <rtf\_namespace>
- Kubernetes DNS の健全性を確認する
    
    rtfctl status dns-check --node-label "<k>:<v>"

### [](#test)`test`

Runtime Fabric コントロールプレーンへのアウトバウンドネットワーク接続を検証します。

- 任意のノードでのチェックをスケジュールする
    
    rtfctl test outbound-network --namespace <rtf\_namespace>
- `node-label`​ パラメーターを満たすノードでのチェックをスケジュールする
    
    rtfctl test outbound-network --node-label "<k>:<v>" --namespace <rtf\_namespace>
- すべてのノードでのチェックをスケジュールする
    
    rtfctl test outbound-network --all --namespace <rtf\_namespace>

## [](#使用方法)使用方法

### [](#mule-ライセンスのインストール)Mule ライセンスのインストール

1. 必ずライセンスを Base64 でエンコードしてください。
2. 次のコマンドを実行します。
    
    $ sudo ./rtfctl apply mule-license '<license-key-information>'  --namespace rtf1
    Updating rtf namespace... OK

### [](#ヒープダンプの取得)ヒープダンプの取得

$ sudo /usr/local/bin/rtfctl heapdump hello-world /tmp/dump.hprof --app-namespace bed42b62-XXXX --namespace rtf1
Dumping heap for hello-world-f76484d8-l44qv...
Heap dump written to /tmp/dump.hprof

追加の情報については、​`rtfctl heapdump -h`​ コマンドを実行します。

### [](#複数のレプリカとの連携)複数のレプリカとの連携

`--pod`​ フラグを受け入れるアプリケーション管理コマンドの場合、​`describe`​ コマンドを使用してレプリカのリストを取得できます。

$ sudo ./rtfctl describe apps hello-world --app-namespace bed42b62-XXXX --namespace rtf1
Name:              hello-world
Namespace:         bed42b62-XXXX
Status:            PROGRESSING
Runtime:           2
ID:
Version:
Organization ID:   d30f74c0-XXXX
Replicas:          1 desired | 1 updated | 1 total | 0 available | 1 unavailable

  Name                             Status
  ----                             ------
  hello-world-77f5897949-z54gb   Pending

## [](#auditing)rtfctl 操作の監査

`rtfct`​l コマンドラインツール (v1.0.29 以降) は、クラスター上の ​`rtfctl`​ 操作を監査し、Runtime Fabric コアソフトウェアに影響を与える操作の追跡を支援します。

以下の点に留意してください。

- 監査ログは ​`rtfctl-audit`​ 名前空間の Kubernetes シークレットに保存されます。
- 監査ログはクラスターにスコープ設定され、Runtime Fabric コアソフトウェアのライフサイクルには添付されません。
- 監査プロセスが操作の監査に失敗しても、コマンド実行は操作可能な状態を維持します。

操作を監査するには、次のコマンドを実行します。

$ sudo ./rtfctl audit-logs

出力例:

\[{"timestamp":"2023-10-26 00:52:24.446 +0000 UTC","kubeContext":"test-k8scontext","command":\["./rtfctl","restart","test-application","--app-namespace","8456f9c7-2149-4983-b02b-6b18ddd28efe","--namespace","rtf"\]}\]

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">現在、監査ログのロールオーバーや循環はサポートされていません。</td></tr></tbody></table>

## [](#rtfctl-出力の理解)rtfctl 出力の理解

`rtfctl`​ コマンドラインツールでは通常、他のアプリケーションやシステムツールを呼び出し、これらの呼び出しの出力は標準出力および標準エラー出力に送信されます。この出力は実行される各操作のコンテキストで記述されます。

操作が成功したか失敗したかを明確にするために、​`rtfctl`​ コマンドラインツールには最も詳細なコマンドの最後の出力行が含まれます。通常の操作には、停止しているシステムユニットをもう一度停止しようとした場合など、中間の​_失敗_​メッセージが含まれる場合があります。

メッセージが問題を示しているかどうか疑わしい場合は、システム管理者と話し合うか、MuleSoft サポートにお問い合わせください。

## [](#以前の-rtfctl-cli-バージョンのダウンロード)以前の rtfctl CLI バージョンのダウンロード

次の REST API コールを使用して、さまざまな rtfctl ツールの CLI バージョンをダウンロードできます。

curl -L https://anypoint.mulesoft.com/runtimefabric/api/download/rtfctl/{version} -o rtfctl

## [](#関連情報)関連情報

- [Runtime Fabric で使用されるプロキシの管理](https://docs.mulesoft.com/jp/runtime-fabric/2.6/manage-proxy-self)
- [Runtime Fabric でのセキュアプロパティの管理](https://docs.mulesoft.com/jp/runtime-fabric/2.6/manage-secure-properties)