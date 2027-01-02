---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6c862a7ac130c8da589ae8588813438f28748dfe86030ef4068340d5b1ddbe21
title: Runtime Manager の監視ダッシュボード
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/runtime-manager/monitoring-dashboards.md
canonical_url: https://docs.mulesoft.com/jp/runtime-manager/monitoring-dashboards
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1f5ffebd81b8e0a5f4cf9ddea728991821f320c65309edc02a3fbfd7f37327cb
description: MuleSoft Documentation Site
products:
  - Runtime Manager
latest: true
---
# Runtime Manager の監視ダッシュボード

Anypoint Runtime Manager の監視ダッシュボードには、デプロイされたアプリケーションとデプロイ先のシステムの両方の使用状況メトリクスの詳細が表示されます。

Anypoint Platform Private Cloud Edition では、Anypoint の監視ダッシュボード機能はサポートされていません。

ダッシュボードを表示するには、Runtime Manager の「Read Application (アプリケーションの参照)」権限または Runtime Manager の「Read Servers (サーバーの参照)」権限が必要です。

Anypoint Runtime Manager には以下のダッシュボードがあります。

- [アプリケーション監視ダッシュボード](#アプリケーション監視ダッシュボード)
    
    デプロイメント対象や状況など、アプリケーションに関する情報を表示します。
    
    Runtime Manager は、組み込みとクラシックの 2 種類のアプリケーションダッシュボードインターフェースを提供しています。表示されるダイアログボックスは、選択したアプリケーションのバージョン、種別、デプロイメント方法によって異なります。
- [サーバー監視ダッシュボード](#サーバー監視ダッシュボード)
    
    ヒープメモリと CPU のパーセンテージや、詳細なメモリ使用状況メトリクスなど、サーバーに関する高レベル情報を表示します。
- [サーバーグループまたはクラスター監視ダッシュボード](#サーバーグループまたはクラスター監視ダッシュボード)
    
    グループまたはクラスター内で選択されたサーバーの集計メトリクスを表示します。

これらのダッシュボードから収集した情報を使用して、以下を行うことができます。

- アプリケーションとサーバーのアラートを設定し、いずれかのメトリクスが長時間にわたって重大値を示すと自動的に通知されるようにします。
- 失敗の根本原因の分析、パフォーマンスのボトルネックの特定、会社の手続きに準拠しているかどうかのテストにインサイトを活用します。

## [](#アプリケーション監視ダッシュボード)アプリケーション監視ダッシュボード

[![logo cloud2 active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-cloud2-active.png "CloudHub 2.0")](deployment-strategies#cloudhub-2-0) [![logo cloud active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-cloud-active.png "CloudHub")](deployment-strategies#cloudhub-deployments) [![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-hybrid-active.png "Hybrid")](deployment-strategies#hybrid-deployments) [![logo rtf active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-rtf-active.png "Runtime Fabric")](deployment-strategies#anypoint-runtime-fabric-deployments)

アプリケーション監視ダッシュボードは、統合されたアプリケーションに関する次のような質問に答えるのに役立ちます。

- 使用量のピークが発生したのいつか?
- 高トラフィックのピークが応答時間に与える影響は?
- アプリケーションの背後の処理能力はこれらの高トラフィックのピークに適切に対処できているか?
- 高トラフィックのピークがメッセージの失敗率に与える影響は?
- 同じサーバーで実行されている他のアプリケーションの高トラフィックのピークが、特定のアプリケーションのパフォーマンスに与える影響は?

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ワーカーの再起動後は、CPU とメモリの情報はダッシュボードには表示されません。これらの情報を維持するには、​<code>dashboardStats</code>​ API を使用してください。または、Anypoint Monitoring で Titanium サブスクリプションを使用することで、このデータを保存できます。</td></tr></tbody></table>

### [](#組み込み-anypoint-monitoring-ダッシュボード)組み込み Anypoint Monitoring ダッシュボード

Anypoint Monitoring ダッシュボードは、クラシックアプリケーション監視ダッシュボードよりも多くの監視メトリクスを提供し、いろいろな種類のグラフを表示する複数のページがあります。

このダイアログボックスは、選択したアプリケーションが以下の場合に表示されます。

- CloudHub または Runtime Fabric にデプロイされている
- Mule 3.8.7-AM または 3.9.0 以降で実行されている
- Anypoint Monitoring が有効になっている

詳細については、Anypoint Monitoring ドキュメントの​[「組み込みアプリケーションダッシュボード」](https://docs.mulesoft.com/jp/monitoring/app-dashboards)​を参照してください。

### [](#クラシックアプリケーション監視ダッシュボード)クラシックアプリケーション監視ダッシュボード

クラシックアプリケーション監視ダッシュボードは、Mule メッセージ、CPU、およびメモリのメトリクスを表示します。

このダイアログボックスは、選択したアプリケーションが以下の場合に表示されます。

- CloudHub にデプロイされている
- 3.8.7 より前の Mule バージョンで実行されている
- オンプレミスでデプロイされている (ハイブリッド)
    
    ハイブリッドアプリケーションでは、監視が有効で、過去 24 時間に渡って監視された CPU メトリクスが存在する場合にダッシュボードが表示されます。
- 監視が有効化されていない

### [](#アプリケーション監視ダッシュボードにアクセスする)アプリケーション監視ダッシュボードにアクセスする

アプリケーションの監視ダッシュボードにアクセスしたときに表示されるダイアログボックスは、選択したアプリケーションのバージョン、種別、デプロイメント方法によって異なります。

アプリケーション監視ダッシュボードにアクセスするには、次の手順を実行します。

1. Runtime Manager で ​**\[Applications (アプリケーション)\]**​ をクリックします。
2. 監視するアプリケーションの名前を選択します。

### [](#アプリケーション監視ダッシュボードの操作)アプリケーション監視ダッシュボードの操作

表示しているダッシュボードの右上隅にある目的の期間を選択することで、異なる時間範囲でグラフを表示できます。

- 組み込み Anypoint Monitoring ダッシュボード:
    
    ![monitoring dashboards time ranges](/mulesoft/current/ja-jp/runtime-manager/_images/monitoring-dashboards-time-ranges.png)
- クラシックアプリケーション監視ダッシュボード
    
    ![monitoring dashboards cbd92](/mulesoft/current/ja-jp/runtime-manager/_images/monitoring-dashboards-cbd92.png)
    
    選択された各時間範囲の時間単位を下表に示します。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
<col style="width: 25%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"></th>
<th class="tableblock halign-left valign-top" colspan="3"><strong>グラフに表示される平均、最小、最大:</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>選択された時間範囲</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Mule メッセージ数</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>エラー数</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>応答時間 (ミリ秒)</strong></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>3 時間</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">毎分</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">毎分</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">毎分</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>24 時間</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 分ごと</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 分ごと</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">8 分ごと</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>7 日間</strong>​</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">毎時</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">毎時</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">毎時</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>2 週間</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2 時間ごと</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2 時間ごと</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">2 時間ごと</p></td>
</tr>
</tbody>
</table>
    
    アプリケーションが同時に複数のワーカーで実行される場合は、異なる色で区別した曲線として、同じグラフ上に表示されます。
    
    アプリケーションがサーバーグループまたはクラスターで実行されている場合は、グループまたはクラスターに含まれるサーバーの集計メトリクスが 1 本の折れ線として各グラフに表示されます。メトリクスを個々のサーバーレベルで表示するには、個々のサーバーのダッシュボードを参照してください。サーバーで複数のアプリケーションが実行中の場合、表示されるのはサーバーの総合的なパフォーマンスで、実行中のアプリケーションごとに区別されません。

## [](#サーバー監視ダッシュボード)サーバー監視ダッシュボード

[![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-hybrid-active.png "Hybrid")](deployment-strategies#hybrid-deployments) [![logo server active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-server-active.png "Anypoint Platform PCE")](deployment-strategies#anypoint-platform-pce-deployments)

サーバー監視ダッシュボードは、ヒープメモリと CPU のパーセンテージや、詳細なメモリ使用状況メトリクスなど、サーバーに関する高レベル情報を表示します。

### [](#アプリケーション監視ダッシュボードにアクセスする-2)アプリケーション監視ダッシュボードにアクセスする

サーバー監視ダッシュボードにアクセスするには、次の手順を実行します。

1. Runtime Manager で ​**\[Servers (サーバー)\]**​ をクリックします。
2. 監視するサーバーの名前を選択します。
    
    サーバーのダッシュボードが表示されます。
    
    ![monitoring dashboards server](/mulesoft/current/ja-jp/runtime-manager/_images/monitoring-dashboards-server.png)

サーバーの監視ダッシュボードには、サーバーが含まれる​[サーバーグループダッシュボードまたはクラスターダッシュボード](#サーバーグループダッシュボードまたはクラスターダッシュボードにアクセスする)​から移動することもできます。

### [](#サーバー監視ダッシュボードの操作)サーバー監視ダッシュボードの操作

サーバー監視ダッシュボードでは、メトリクスを 2 つのタブで表示します。

- [Overview (概要) タブ](#overview-概要-タブ)
    
    サーバーのメモリと CPU の使用量を概要レベルで表示します。
- [Breakdown (詳細分析) タブ](#breakdown-詳細分析-タブ)
    
    サーバーメモリの各部を別々に追跡する詳細なメトリクスを表示します。

表示しているダッシュボードの右上隅にある目的の期間を選択することで、異なる時間範囲でグラフを表示できます。

![monitoring dashboards cbd92](/mulesoft/current/ja-jp/runtime-manager/_images/monitoring-dashboards-cbd92.png)

グラフ上にマウスポインターを置くことで、その時点で発生したアクティビティに関する数値の詳細がフロート表示されます。

![monitoring dashboards hover](/mulesoft/current/ja-jp/runtime-manager/_images/monitoring-dashboards-hover.png)

サーバーで複数のアプリケーションが実行されている場合は、アプリケーションのチェックボックスをオンにすることで右側にデータの詳細ペインを表示して、別々のグラフセットで各アプリケーションのパフォーマンスを確認できます。

ダッシュボードのメモリ使用量のグラフは以下の値を追跡します。

- **使用量**
    
    現在使用中のメモリの量 (MB 単位)。
    
    Java VM が使用メモリを増量してコミット済みメモリよりも大きくしようとすると、使用量が合計未満であっても、メモリの割り当てが失敗します。
- **Total (合計)**
    
    サーバーが使用できるメモリの最大量 (MB 単位)。最大量は変動するか、または未定義の場合があります。
- **Committed (コミット済み)**
    
    Java VM で使用できるメモリの量 (MB 単位)。この量は時間と共に変動します。コミット済みメモリの量は、常に使用メモリの量以上になります。

#### [](#overview-概要-タブ)Overview (概要) タブ

\[Overview (概要)\] タブのグラフには、メモリと CPU の使用量に高レベルのメトリクスが表示されます。

ヒープメモリ

合計ヒープメモリ使用量 (MB 単位)。

- ヒープメモリの使用量
- メモリ合計
- コミット済みヒープメモリ
    
    ![monitoring dashboards heap](/mulesoft/current/ja-jp/runtime-manager/_images/monitoring-dashboards-heap.png)

ヒープメモリの各コンポーネントの詳細は、​[Breakdown (詳細分析) タブ](#breakdown-詳細分析-タブ)を参照してください。

CPU

Windows ではこのメトリクスは使用できません。

サーバーの合計 CPU 使用量:

- CPU 使用量
- Available Processors (使用可能なプロセッサー)
- Load Average (負荷平均)

![monitoring dashboards cpu](/mulesoft/current/ja-jp/runtime-manager/_images/monitoring-dashboards-cpu.png)

**\[CPU Usage (CPU 使用量)\]**​ は、サーバーの使用済み処理容量を示すパーセンテージ値です。 **\[Available Processors (使用可能なプロセッサー)\]**​ は、サーバーで使用可能なプロセッサー数を示す整数値です。 CPU 負荷とは、サーバーの CPU によって実行されている、または実行を待機しているタスクの数です。 **\[Load Average (負荷平均)\]**​ は、指定された期間の実行中、または CPU 時間の割り当てを待機中のプロセスの平均数を示す整数値です。

#### [](#breakdown-詳細分析-タブ)Breakdown (詳細分析) タブ

\[Breakdown (詳細分析)\] タブのグラフは、サーバーメモリの各部を別々に追跡する詳細なメトリクスを表示します。

- ヒープメモリメトリクスは、JVM ヒープを構成するサーバーメモリ部分に関連します。
    
    - [Eden](#eden)
    - [Survivor](#survivor)
    - [Old Gen (旧世代)](#old_gen)
- 非ヒープメモリメトリクスは、JVM ヒープの外側に存在するメモリを指します。
    
    - [Code Cache (コードキャッシュ)](#code_cache)
    - [Compressed Class Space (圧縮クラス領域)](#compressed_class)
    - [メタ領域](#metaspace)

Thread Count (スレッド数)

個々の Java スレッド数の推移。

![monitoring dashboards threads](/mulesoft/current/ja-jp/runtime-manager/_images/monitoring-dashboards-threads.png)

ガベージコレクション

ヒープの以下の領域のメトリクス:

- Young Generation (新世代)、すべての新しいオブジェクトが割り当てられます。
- Old Generation (旧世代)、存続しているオブジェクトが格納されます。
    
    ![monitoring dashboards garbage](/mulesoft/current/ja-jp/runtime-manager/_images/monitoring-dashboards-garbage.png)

Class Loading (クラスローディング)

JVM にあるすべてのアプリケーションを合計した、現在ロード済みまたはロード中のクラスの量:

![monitoring dashboards classloading](/mulesoft/current/ja-jp/runtime-manager/_images/monitoring-dashboards-classloading.png)

Eden

ほとんどのオブジェクトに最初に割り当てられるメモリが含まれているヒープ領域内のプール。

![monitoring dashboards eden](/mulesoft/current/ja-jp/runtime-manager/_images/monitoring-dashboards-eden.png)

Survivor

Eden 領域のガベージコレクションを耐え抜いたオブジェクトが含まれているヒープ内のプール。

![monitoring dashboards survivor](/mulesoft/current/ja-jp/runtime-manager/_images/monitoring-dashboards-survivor.png)

Old Gen (旧世代)

Survivor 領域内にしばらく存在したオブジェクトが含まれているヒープ内のプール。

![monitoring dashboards tenure](/mulesoft/current/ja-jp/runtime-manager/_images/monitoring-dashboards-tenure.png)

Code Cache (コードキャッシュ)

ネイティブコードのコンパイルと保存に使用されるメモリが含まれる領域。

![monitoring dashboards cache](/mulesoft/current/ja-jp/runtime-manager/_images/monitoring-dashboards-cache.png)

Compressed Class Space (圧縮クラス領域)

このメトリクスは、JDK 8+ を使用する場合にのみ使用できます。

![monitoring dashboards class space](/mulesoft/current/ja-jp/runtime-manager/_images/monitoring-dashboards-class-space.png)

Metaspace (メタ領域)

クラスのメタデータの表現にネイティブメモリが使用される JVM のメモリ領域。

このメトリクスは、JDK 8+ を使用する場合にのみ使用できます。

![monitoring dashboards meta](/mulesoft/current/ja-jp/runtime-manager/_images/monitoring-dashboards-meta.png)

現時点のメタ領域の上限は 256 MB です。

## [](#サーバーグループまたはクラスター監視ダッシュボード)サーバーグループまたはクラスター監視ダッシュボード

[![logo hybrid active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-hybrid-active.png "Hybrid")](deployment-strategies#hybrid-deployments) [![logo server active](https://docs.mulesoft.com/mulesoft/current/ja-jp/runtime-manager/_images/logo-server-active.png "Anypoint Platform PCE")](deployment-strategies#anypoint-platform-pce-deployments)

サーバーグループまたはクラスター監視ダッシュボードを使用すると、グループまたはクラスター内のサーバーの集計メトリクスを表示できます。

サーバーグループまたはクラスター監視ダッシュボードには、以下の集計メトリクスが表示されます。

- CPU usage (CPU 使用量) (最大量に対する割合)
- Memory usage (メモリ使用量) (MB 単位)
- Heap total (ヒープ合計) (MB 単位)

選択されたサーバーの集計メトリクスは、1 本の折れ線として各グラフに表示されます。

### [](#サーバーグループダッシュボードまたはクラスターダッシュボードにアクセスする)サーバーグループダッシュボードまたはクラスターダッシュボードにアクセスする

オンプレミスデプロイでサーバーグループまたはクラスター内のサーバーの集計メトリクスを表示するには、次の手順を実行します。

1. Runtime Manager で ​**\[Servers (サーバー)\]**​ をクリックします。
2. ダッシュボードを表示するクラスターまたはサーバーグループの名前をクリックします。
3. 集計メトリクスを詳細ペインに表示する 1 つ以上のサーバーまたはアプリケーションをリストから選択します。

### [](#グループダッシュボードまたはクラスターダッシュボードの操作)グループダッシュボードまたはクラスターダッシュボードの操作

右上隅にある期間を選択することで、異なる時間間隔でグラフを表示できます。

![monitoring dashboards cbd92](/mulesoft/current/ja-jp/runtime-manager/_images/monitoring-dashboards-cbd92.png)

適切なタブをクリックすることで、サーバーまたはアプリケーションの情報を表示できます。

![monitoring dashboards 6fe9f](/mulesoft/current/ja-jp/runtime-manager/_images/monitoring-dashboards-6fe9f.png)

このダイアログボックスで、​[サーバー](#サーバー監視ダッシュボードにアクセスする)​または​[アプリケーション](#アプリケーション監視ダッシュボードにアクセスする)​の名前をクリックすると、それぞれのダッシュボードにアクセスできます。

## [](#関連情報)関連情報

- [Anypoint Monitoring の概要](https://docs.mulesoft.com/jp/monitoring/)
- [CloudHub API ダッシュボード統計](https://anypoint.mulesoft.com/exchange/portals/anypoint-platform/f1e97bc6-315a-4490-82a7-23abe036327a.anypoint-platform/cloudhub-api/1.0.11/console/method/%231708/)
- [Mule アプリケーションの Anypoint Monitoring の設定と有効化 (CloudHub)](https://docs.mulesoft.com/jp/monitoring/configure-monitoring-cloudhub)
- [組み込みアプリケーションダッシュボード](https://docs.mulesoft.com/jp/monitoring/app-dashboards)
- [CloudHub](https://docs.mulesoft.com/cloudhub/)
- [クラスタリング](https://docs.mulesoft.com/cloudhub/cloudhub-fabric)
- [アラート](https://docs.mulesoft.com/jp/runtime-manager/alerts-on-runtime-manager)
- [インサイト](https://docs.mulesoft.com/jp/runtime-manager/insight)