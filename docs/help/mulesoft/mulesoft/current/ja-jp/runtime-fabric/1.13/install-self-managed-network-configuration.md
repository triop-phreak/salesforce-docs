---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ccf9a4eb2e4450678da8d5371d20813067fb0301575eaf9340304c432447ee59
title: 自己管理型 Kubernetes の Runtime Fabric をサポートするためのネットワークの設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-fabric/1.13/install-self-managed-network-configuration.md
canonical_url: https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-self-managed-network-configuration
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e587d0c903ea730c3bf9011ea7acb762ace51e02c038ae9a223aaf71fdb0be51
description: MuleSoft Documentation Site
products:
  - Runtime Fabric
release: "1.13"
latest: false
---
# 自己管理型 Kubernetes の Runtime Fabric をサポートするためのネットワークの設定

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-important" title="Important"></i>
</td>
<td class="content">
<div class="paragraph">
<p>ネットワーク設定は IT 管理者が実行する必要があります。</p>
</div>
</td>
</tr>
</tbody></table>

自己管理型 Kubernetes の Runtime Fabric をインストールまたは使用する前に、次のポートとホスト名が正しく設定されていることを確認します。

## [](#ポート設定)ポート設定

Runtime Fabric をインストールまたは実行するには、Kubernetes インストールで次のポートが設定されていることを確認します。

プロトコル対応のファイアウォールの場合は、次のポートトラフィックに Websockets 経由の AMQP (Advanced Message Queuing Protocol) を許可することを検討してください。

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
<div class="paragraph">
<p>次の表には、Anypoint Platform のポートおよびホスト名は含まれていませんが、これらの許可する必要がある可能性があります。追加のポートおよびホスト名のリストについては、​<a href="https://docs.mulesoft.com/jp/mule-gateway/mule-gateway-hostnames" class="xref page">Anypoint Mule ゲートウェイのドキュメント</a>​を参照してください。</p>
</div>
</td>
</tr>
</tbody></table>

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">ポート</th>
<th class="tableblock halign-left valign-top">レイヤー 4 プロトコル</th>
<th class="tableblock halign-left valign-top">レイヤー 5 プロトコル</th>
<th class="tableblock halign-left valign-top">ソース</th>
<th class="tableblock halign-left valign-top">宛先</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API コンシューマー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべてのノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">イングレスコントローラーへのインバウンド API 要求を許可</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">WebSockets 経由の AMQP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべてのノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インターネット</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Platform 管理サービス</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">443</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">HTTPS</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべてのノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インターネット</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Manager のポリシーの更新、API Analytics の取り込み、リソースの取得 (アプリケーションファイル、コンテナ画像)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">443 (v1.8.50 以降)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">TCP</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Lumberjack</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべてのノード</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">インターネット</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint Monitoring、Anypoint Visualizer</p></td>
</tr>
</tbody>
</table>

## [](#永続性ゲートウェイで使用するポート)永続性ゲートウェイで使用するポート

永続性ゲートウェイには、Mule アプリケーションレプリカに永続データを保存するために Postgres 準拠のデータベースが必要です。Kubernetes クラスターがこのデータベースとポートにアクセスできることを確認してください。​[「永続性ゲートウェイ」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/persistence-gateway)​を参照してください。

## [](#ホスト名設定)ホスト名設定

自己管理型 Kubernetes の Runtime Fabric を正しく機能させるには、次のホスト名設定が必要です。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Port (ポート)</th>
<th class="tableblock halign-left valign-top">プロトコル</th>
<th class="tableblock halign-left valign-top">ホスト名</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>443</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>WebSockets 経由の AMQP</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>US コントロールプレーン: <code>transport-layer.prod.cloudhub.io</code>​</p>
</li>
<li>
<p>EU コントロールプレーン: <code>transport-layer.prod-eu.msap.io</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>コントロールプレーンとやりとりするための Runtime Fabric メッセージブローカー。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>443 (v1.8.50 以降)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TCP (Lumberjack)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>US コントロールプレーン: <code>dias-ingestor-router.us-east-1.prod.cloudhub.io</code>​</p>
</li>
<li>
<p>EU コントロールプレーン: <code>dias-ingestor-nginx.prod-eu.msap.io</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Fabric 用の Anypoint Monitoring エージェント。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>5044 (レガシー)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>TCP (Lumberjack)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>US コントロールプレーン: <code>dias-ingestor-nginx.prod.cloudhub.io</code>​</p>
</li>
<li>
<p>EU コントロールプレーン: <code>dias-ingestor-nginx.prod-eu.msap.io</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Fabric 用の Anypoint Monitoring エージェント。</p>
</div>
<div class="paragraph">
<p><strong>Runtime Fabric バージョン 1.8.50 以降では、このポートは厳密には要求されません。このポートは将来廃止される予定です。</strong>​</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>443</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTPS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>anypoint.mulesoft.com</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アセットを取得するための Anypoint Platform。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>443</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTPS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>kubernetes-charts.storage.googleapis.com</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Kubernetes ベースチャートリポジトリ。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>443</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTPS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>docker-images-prod.s3.amazonaws.com</code></p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Kubernetes ベースチャートリポジトリ。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>443</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTPS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>US コントロールプレーン: <code>worker-cloud-helm-prod.s3.amazonaws.com</code>​</p>
</li>
<li>
<p>EU コントロールプレーン: <code>worker-cloud-helm-prod-eu-rt.s3.amazonaws.com</code>​、​<code>worker-cloud-helm-prod-eu-rt.s3.eu-central-1.amazonaws.com</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Fabric バージョンリポジトリ。Runtime Fabric インストールでは、インストールおよびアップグレード時にこのリポジトリからのソフトウェアが使用されます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>443</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTPS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>US コントロールプレーン: <code>exchange2-asset-manager-kprod.s3.amazonaws.com</code>​</p>
</li>
<li>
<p>EU コントロールプレーン: <code>exchange2-asset-manager-kprod-eu.s3.amazonaws.com</code>​、​<code>exchange2-asset-manager-kprod-eu.s3.eu-central-1.amazonaws.com</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションアセット用の Anypoint Exchange。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>443</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTPS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>US コントロールプレーン: <code>exchange-files.anypoint.mulesoft.com</code>​</p>
</li>
<li>
<p>EU コントロールプレーン: <code>exchange-files.eu1.anypoint.mulesoft.com</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アプリケーションファイル用の Anypoint Exchange。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>443</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTPS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>US コントロールプレーン: <code>rtf-runtime-registry.kprod.msap.io</code>​</p>
</li>
<li>
<p>EU コントロールプレーン: <code>rtf-runtime-registry.kprod-eu.msap.io</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Fabric Docker リポジトリ。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>443</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTPS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>US コントロールプレーン: <code>prod-us-east-1-starport-layer-bucket.s3.amazonaws.com</code>​、​<code>prod-us-east-1-starport-layer-bucket.s3.us-east-1.amazonaws.com</code>​</p>
</li>
<li>
<p>EU コントロールプレーン: <code>prod-eu-central-1-starport-layer-bucket.s3.amazonaws.com</code>​、​<code>prod-eu-central-1-starport-layer-bucket.s3.eu-central-1.amazonaws.com</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Fabric Docker イメージの配信。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>443</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTPS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>US コントロールプレーン: <code>runtime-fabric.s3.amazonaws.com</code>​</p>
</li>
<li>
<p>EU コントロールプレーン: <code>runtime-fabric-eu.s3.amazonaws.com</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Runtime Fabric Docker リポジトリ。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>443</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>HTTPS</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>US コントロールプレーン: <code>configuration-resolver.prod.cloudhub.io</code>​</p>
</li>
<li>
<p>EU コントロールプレーン: <code>configuration-resolver.prod-eu.msap.io</code></p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint 設定リゾルバー。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#アウトバウンド接続の確認)アウトバウンド接続の確認

すべての Anypoint Runtime Fabric クラスターには Anypoint コントロールプレーンとの接続が必要であり、接続が干渉されると機能が制限され、結果としてアプリケーションのデプロイメントに失敗したり、Anypoint Runtime Manager で状況が低下したりするおそれがります。

`rtfctl`​ を使用して、Runtime Fabric に必要なアウトバウンド接続があることを確認できます。各ノードで、​[「rtfctl のインストール」](https://docs.mulesoft.com/jp/runtime-fabric/1.13/install-rtfctl)​の手順に従って ​`rtfctl`​ をインストールします。

必要なアウトバウンド接続を検証するには、クラスターのすべてのコントローラーとワーカーノードで次のコマンドを実行します。

sudo ./rtfctl test outbound-network

サンプル出力:

\[root@rtf-controller-1 runtimefabric\]# sudo ./rtfctl test outbound-network
Using proxy configuration from Runtime Fabric (proxy "", no proxy "")

Using 'US' region
transport-layer.prod.cloudhub.io:443 ✔
https://anypoint.mulesoft.com ✔
https://worker-cloud-helm-prod.s3.amazonaws.com ✔
https://exchange2-asset-manager-kprod.s3.amazonaws.com ✔
https://ecr.us-east-1.amazonaws.com ✔
https://494141260463.dkr.ecr.us-east-1.amazonaws.com ✔
https://prod-us-east-1-starport-layer-bucket.s3.amazonaws.com ✔
https://runtime-fabric.s3.amazonaws.com ✔
tcp://dias-ingestor-nginx.prod.cloudhub.io:443 ✔

アウトバウンド接続に問題があり、Runtime Fabric が必要な Anypoint コントロールプレーンサービスのいずれかにアクセスできない場合、ネットワークチームと協力して、ポートの設定セクションで説明されているように必要なポート IP およびホスト名を許可リストに追加していることを確認してください。

## [](#証明書設定)証明書設定

異なるエンドポイントが相互 TLS 認証を使用して接続を確立できるようにするには、次の証明書を許可するための SSL パススルーを設定する必要があります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">コントロールプレーン</th>
<th class="tableblock halign-left valign-top">証明書</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>US コントロールプレーン</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>transport-layer.prod.cloudhub.io</code><br>
configuration-resolver.prod.cloudhub.io</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>EU コントロールプレーン</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>transport-layer.prod-eu.msap.io</code><br>
<code>configuration-resolver.prod-eu.msap.io</code></p>
</div></div></td>
</tr>
</tbody>
</table>