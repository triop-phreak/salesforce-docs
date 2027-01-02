---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fcabd8ce9a624c434ac7d40612836d31d80204f7887956b9c10886f2a6643d3c
title: Anypoint Platform PCE がサポートする設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/private-cloud/3.2/supported-cluster-config.md
canonical_url: https://docs.mulesoft.com/jp/private-cloud/3.2/supported-cluster-config
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a8a3398758448288a179fd2d644deda92eafea1128f15d8f45e5a770b35f8241
description: MuleSoft Documentation Site
products:
  - Anypoint Platform Private Cloud Edition
release: "3.2"
latest: false
---
# Anypoint Platform PCE がサポートする設定

プラットフォームのパフォーマンス、安定性、高可用性を保証するため、Anypoint Platform Private Cloud Edition (Anypoint Platform PCE) は、4 ノードと 7 ノードの 2 つのネットワーク設定をサポートします。どちらの設定でも、高可用性とパフォーマンスを保証するためには、各ノードは別々のサーバーで動作する必要があります。仮想マシンを使用してノードをホストしている場合は、各 VM ノードが別々の物理サーバーで動作していることを確認してください。

4 ノード設定と 7 ノード設定の両方に 2 つの個別のコンポーネントがあります。

- Anypoint Platform コア
- Monitoring Center アドオン (省略可能)

## [](#4-ノード設定)4 ノード設定

4 ノード設定は、Anypoint Platform PCE でサポートされる最小の設定です。これは、高可用性とフェールオーバーを実現できる最小数のノードです。この構成では、各ノードがプラットフォームアプリケーションとサービスをホストします。4 つの各ノードにトラフィックをラウンドロビン方式で分散させるようにロードバランサーを設定する必要があります。

![4 ノード設定](/mulesoft/current/ja-jp/private-cloud/3.2/_images/configuration-4-node.png)

3 つのノードで、データベースとオブジェクトストアのインスタンスをホストします。データベースとオブジェクトストアをホストすることで永続性が実現しますが、ディスクとメモリの最小要件が大きくなります。3 つのノードにデータベースが常駐しますが、1 つのデータベースのみがプライマリとして使用されます。各ノードのアプリケーションは、このデータベースにのみデータを書き込みます。他の 2 つのデータベースインスタンスはマスターデータベースのホットスタンバイインスタンスであり、プライマリで障害が発生した場合にプライマリデータベースの役割を引き継ぎます。

## [](#7-ノード設定)7 ノード設定

7 ノード設定では、4 つのノードがプラットフォームのアプリケーションとサービスをホストします。残りの 3 つのノードはデータベースとオブジェクトストアのインスタンスをホストします。データベースは各ノードに常駐しますが、いずれか 1 つのデータベースノードのみがプライマリとなります。各ノードのアプリケーションは、このデータベースにのみデータを書き込みます。他の 2 つのデータベースインスタンスはマスターデータベースのホットスタンバイインスタンスであり、プライマリで障害が発生した場合にプライマリデータベースの役割を引き継ぎます。

![7 ノード設定](/mulesoft/current/ja-jp/private-cloud/3.2/_images/configuration-7-node.png)

クラスター内のすべてのノードでトラフィックをラウンドロビン方式で分散させるには、ロードバランサーを設定する必要があります。

## [](#サポートされるプラットフォームコンポーネントおよび設定)サポートされるプラットフォームコンポーネントおよび設定

<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-warning" title="Warning"></i>
</td>
<td class="content">
<div class="paragraph">
<p>以下の推奨事項と制限は次のいずれかのリソースに基づきます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p>8 コア、32 GB RAM を搭載したノード 4 台から構成される 4 ノード環境</p>
</li>
<li>
<p>8 コア、32 GB RAM を搭載したノード 7 台から構成される 7 ノード環境。</p>
</li>
</ul>
</div>
</td>
</tr>
</tbody></table>

### [](#mule-runtime-engine-および-mule-アプリケーション)Mule Runtime Engine および Mule アプリケーション

Anypoint Platform PCE でサポートされる Mule インスタンスと Mule アプリケーションの推奨数と最大数を次の表に示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"></th>
<th class="tableblock halign-left valign-top">4 ノード設定</th>
<th class="tableblock halign-left valign-top">7 ノード設定</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">環境ごとの Mule インスタンスの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">すべての環境での Mule インスタンスの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1500</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">3000</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">サーバーグループごとの Mule インスタンスの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">20</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">20</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クラスターごとの最大 Mule インスタンス数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">環境ごとの管理対象の Mule アプリケーション数 (推奨)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">200 未満</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">約 200</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">環境ごとの管理対象の Mule アプリケーション数 (最大)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">管理対象の Mule インスタンス数 (最大)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">単一 Mule Runtime Engine x 500 または Mule Runtime クラスター x 250 (クラスターごとに 2 個の Mule Runtime Engine で構成される)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">単一 Mule Runtime Engine x 1000 または Mule Runtime クラスター x 500 (クラスターごとに 2 個の Mule Runtime Engine で構成される)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Runtime Engine ごとの Mule アプリケーション数 (推奨)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">25 未満</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">25 未満</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Runtime Engine ごとの Mule アプリケーション数 (最大)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">150</p></td>
</tr>
</tbody>
</table>

### [](#api-および-api-manager)API および API Manager

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">4 ノード設定</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">7 ノード設定</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API グループごとの最大インスタンス数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントアプリケーション数 (ユーザーごと)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5000</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">クライアントアプリケーション数 (ルート組織ごと)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10000</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ルート組織ごとの最大 API インスタンスマネージャー数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">12000</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">適用済みのポリシー数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">12000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">24000</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">作成済みのコントラクト数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">12000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">24000</p></td>
</tr>
</tbody>
</table>

4 ノード設定と 7 ノード設定の両方で次が適用されます。

- API グループごとの最大インスタンス数
- アプリケーション数
- 1 件のポリシーが割り当てられた単一の API 実装は 0.5 API と数えます。
- 最大 5 件のポリシーが割り当てられた単一のクラスタープロキシは 1 と数えます。
- すべての Mule インスタンスは 60 秒に 1 回ポーリングします。

### [](#アクセス管理)アクセス管理

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"></th>
<th class="tableblock halign-left valign-top">4 ノード設定</th>
<th class="tableblock halign-left valign-top">7 ノード設定</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">サポートされるビジネスグループの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">75</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ユーザーの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">10000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
</tbody>
</table>

[ID 管理とサポートされるプロバイダー](https://docs.mulesoft.com/jp/access-management/external-identity)​についての詳細は、アクセス管理のドキュメントを参照してください。

### [](#exchange)Exchange

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"></th>
<th class="tableblock halign-left valign-top">4 ノード設定</th>
<th class="tableblock halign-left valign-top">7 ノード設定</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">最大 Exchange アセット数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">60,000</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">60,000</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">UI を介してアセットをパブリッシュする場合の最大ファイルサイズ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5 MB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">5 MB</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">最大非圧縮ファイルサイズ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">50 MB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">50 MB</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Maven を介してアセットをパブリッシュする場合の最大ファイルサイズ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">200 MB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">200</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">単一アセットの連動関係の最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">最大アイコンサイズ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2 MB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2 MB</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットポータルごとのリソース (添付ファイル) の最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">100</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">アセットポータルへの添付ファイルの最大リソースサイズ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2 MB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2 MB</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RAML またはアセットポータルのインデックス可能な最大アセットコンテンツ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 MB</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 MB</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">組織ごとのカテゴリの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">組織ごとのカスタム設定の最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">500</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ポータル内のページの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">50</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">50</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ページ名の最大長</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">128 文字</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">128 文字</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">レビュータイトルの最大長</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30 文字</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">30 文字</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">レビューテキストの最大長</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2048 文字</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2048 文字</p></td>
</tr>
</tbody>
</table>

RAML またはアセットポータルのインデックス可能な最大アセットコンテンツを 1 MB にすると、ポータルのテキストが 1 MB を超える場合は最初の 1 MB のみがインデックス付けされ、ポータルの RAML 仕様が 1MB を超える場合は最初の 1 MB のみがインデックス付けされます。

### [](#api-designer-および-api-モッキングサービス)API Designer および API モッキングサービス

4 ノード設定と 7 ノード設定の両方に次が適用されます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">プロジェクトの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">バージョン設定システムにより制限される</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">同時ユーザーの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">16</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">モッキングサービスインスタンスの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API バージョンごとに 1</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">モッキングサービスユーザーの最大数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">16</p></td>
</tr>
</tbody>
</table>

### [](#anypoint-monitoring)Anypoint Monitoring

Anypoint Monitoring は省略可能なアドオンコンポーネントです。​[「Anypoint Platform PCE での Anypoint Monitoring」](https://docs.mulesoft.com/jp/private-cloud/3.2/anypoint-monitoring)​を参照してください。Anypoint Platform PCE で Anypoint Monitoring を使用する場合、次の制限が適用されます。

#### [](#拡張-api-の-analytics-monitoring-制限)拡張 API の Analytics Monitoring 制限

- API 概要メトリクス
    
    - 保持: 1 年
- API IP アドレスメトリクス
    
    - 1 分ごとの 1 API あたりの IP アドレス数: 20 個の一意の IP アドレスに制限されます。
    - 保持: 1 時間
- API エンドポイントメトリクス
    
    - 1 分ごとの 1 API あたりのエンドポイント数: 100 個の一意のエンドポイントに制限されます
    - 保持: 1 時間

#### [](#アプリケーション監視制限)アプリケーション監視制限

- 1 分ごとの 1 アプリケーションあたりのエンドポイント数: 5 個の一意のエンドポイント
- 1 分ごとの 1 アプリケーションあたりのクライアント IP アドレス数: 5 個の一意のエンドポイント

#### [](#カスタムメトリクス)カスタムメトリクス

- 最大 10000 アラート
- システム実行数

#### [](#詳細アラートの制限)詳細アラートの制限

- 最大 20 アラート

#### [](#パフォーマンス制限)パフォーマンス制限

- Mule インスタンス数: 3000
- アプリケーション数: 12000
- アプリケーションレプリカ数: 最大 12000。アプリケーションはサーバーグループまたはクラスター内の複数の Mule インスタンスで実行できます。
- API 数: 最大 120000
- カスタムメトリクス数: 50

#### [](#サポートされるパラメーターの例)サポートされるパラメーターの例

- 6000 個のアプリケーション。各アプリケーションに 1 個の追加のレプリカがある場合、12000 個のアプリケーションレプリカに該当
- 2000 個のアプリケーション。各アプリケーションに 6 個の追加のレプリカがある場合、12000 個のアプリケーションレプリカに該当
- 12000 個のアプリケーション。レプリカがない場合、12000 個のアプリケーションレプリカに該当

#### [](#ハードウェア要件)ハードウェア要件

- 3 ノード
- CPU: 32 コア
- メモリ: 128 GB
- ディスク要件:
    
    - AMV ノードごとに 4TB InfluxDB ボリューム
    - AMV ノードごとに 500 GB Logstash ボリューム
    - AMV ノードごとに 500 GB insight-cassandra-meld ボリューム
    - IOPS: ボリュームごとに 1500 IPS (Influx、logstash、insight-cassandra-meld にそれぞれ 1 ボリューム)
    - ネットワーク: 10 GB/秒

#### [](#ライセンス要件)ライセンス要件

- 監視を有効にするには、Influx Enterprise ライセンス (Anypoint Monitoring サブスクリプションに含まれる) が必要です。

### [](#anypoint-visualizer)Anypoint Visualizer

Anypoint Platform PCE では、次の Anypoint Visualizer 機能がサポートされません。

- アプリケーションのリスト
    
    アプリケーションで Anypoint Monitoring が使用されていない場合、Anypoint Visualizer は Anypoint Platform PCE でアプリケーションを追跡できません。
- ポリシー視覚化

## [](#関連情報)関連情報

- [Anypoint Monitoring](https://docs.mulesoft.com/jp/private-cloud/3.2/anypoint-monitoring)
- [Anypoint Visualizer](https://docs.mulesoft.com/visualizer/)