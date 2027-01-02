---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6fe58ff50b2ec5f95fdd034935410d725b444bea6a952936c19c7a25b94b366d
title: 使用量および価格設定メトリクスリファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/general/usage-metrics.md
canonical_url: https://docs.mulesoft.com/jp/general/usage-metrics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f83e7be6bb24480deb0d6abf090268d1e2796a9fa9f3fbf7a613632764d7621a
description: MuleSoft Documentation Site
products:
  - ホーム
latest: true
---
# 使用量および価格設定メトリクスリファレンス

Anypoint Platform は製品全体で使用量メトリクスを取得しますが、すべてのメトリクスが請求可能であったり、使用状況レポートに反映されたりするわけではありません。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">製品</th>
<th class="tableblock halign-left valign-top">メトリクスの説明</th>
<th class="tableblock halign-left valign-top">使用量の詳細</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="6"><p class="tableblock">Mule Runtime</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule flow (Mule フロー): Mule イベントソースまたはルート APIKit 要求が含まれる、デプロイされて実行されている Mule アプリケーション内のフロー</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">フローは、最大同時実行モデルを使用して集約されます。1 か月の使用量とは、1 か月の特定の 1 時間に存在するフローの最大数です。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule message (Mule メッセージ): ランタイムによって処理されたコア情報のコンテナ。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule メッセージは、イベントソースによりトリガーされると 1 単位とみなされます。メッセージは、1 か月間に送信されたすべてのメッセージの合計を使用して集約されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Data throughput (データスループット): Mule アプリケーションがデプロイされ、Mule が実行されているインフラストラクチャとの間で送受信されたデータの総量</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">デプロイされたアプリケーションがそのビジネスロジックを実行するためにデータを送信すると、データスループットが計数されます。これには、監視、ログ、健全性チェック用の内部運用ネットワークトラフィックが含まれますが、これらに限定されません。データスループットは、1 か月間のすべてのバイトの合計として集約されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cluster capacity (クラスター容量): 特定の Runtime Fabric インスタンスの 1 つのデプロイメント対象として機能するワーカーまたはノードのセット。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric インスタンス内の各ノードの割り当て可能な CPU 容量。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CPU Limit (Millicores) (CPU 制限 (ミリコア数)): Runtime Fabric のワーカーノードで使用できる CPU リソースの最大量</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>CPU 使用量は、1 時間や 1 日などの特定の期間で集約されます。</p>
</div>
<div class="paragraph">
<p>各アプリケーションの CPU 制限設定は、各環境 ID でまとめられ、次に各ビジネスグループ、次に本番前 (Sandbox) 環境種別と本番環境種別の各ルート組織 ID で別々にまとめられます。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CPU Reserve (Millicores) (CPU 予約 (ミリコア数)): Runtime Fabric インスタンスのワーカーノードに割り当てられる CPU リソースの保証された最小量</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CPU 予約は、クラスターまたは Runtime Fabric インスタンス内でユーザーがアプリケーション用として予約するために割り当てた CPU リソースの総量を計算することで集約されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Manager</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API instances (API インスタンス): add、promote、または import オプションを使用して作成された後、API Manager によって管理される、本番、本番前、未分類 API (環境に関連付けられない API) 内の API インスタンス。</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API は、削除されるまで API Manager の管理下に置かれます。API Manager のインスタンスは、本番、本番前、および未分類 (環境に関連付けられていない API) の 3 つの別々のメトリクスを使用する最大同時実行モデルを使用して集約されます。</p>
</div>
<div class="paragraph">
<p>+</p>
</div>
<div class="admonitionblock note">
<table>
<tbody><tr>
<td class="icon">
<i class="fa icon-note" title="Note"></i>
</td>
<td class="content">
API Manager のデータは、2024 年 10 月から使用可能です。
</td>
</tr>
</tbody></table>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">API Governance</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">API under Governance (ガバナンス下の API): 少なくとも 1 つのガバナンスプロファイルの選択条件によって識別された API</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>API が管理されている場合、その API のすべてのバージョンが 1 つの管理対象 API とみなされます。API ガバナンスのインスタンスは、最大同時実行モデルを使用して集約されます。1 か月の使用量とは、1 か月の特定の 1 時間内で管理された API の最大数です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Flex Gateway</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Flex Gateway API call (Flex Gateway API コール): 要求に対する応答が成功したかどうかにかかわらず Anypoint Flex Gateway が受信したアクセス要求</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Flex Gateway 要求は、1 か月間のすべての要求の合計として集約されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Composer</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Composer task (Composer タスク): Composer Connector で実行される任意のアクションであり、参照、作成、更新、および削除が含まれますが、これらに限定されません。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Composer タスクは、1 か月間のすべてのアクションの合計として集約されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Robotic Process Automation (“RPA”) bot minutes (Robotic Process Automation (“RPA”) Bot の分数): すべてのボットセッションでプロセスの自動化を実行した分数</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1 つのボットで複数の並列セッションを実行することができます。この場合、RPA Bot の分数は並列セッションごとに集計されます。複数のボットで同じプロセスを実行するように設定することができます。この場合、RPA Bot の分数はこれらの個別のボットセッションごとに集計されます。テストフェーズでのテスト実行またはプロセス実行も、RPA Bot の分数とみなされます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint MQ</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint MQ API request (Anypoint MQ API 要求): Anypoint MQ API から 1 つ以上のメッセージを取得するために実行された要求</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Anypoint MQ は、API 要求を使用して請求を計算します。
Anypoint MQ API 要求は、すべての環境 (本番、本番前、Sandbox、設計を含む) の集約内で計算されます。
Anypoint MQ API 要求は API を介して使用可能で、使用状況レポートで集約されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object Store (オブジェクトストア)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Object Store API request (Object Store API 要求): Object Store API から 1 つ以上のメッセージを取得するために実行された要求。詳細な定義は、Object Store のドキュメントを参照してください</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">各 Object Store API 要求には最大 100 KB のデータが含まれます。100 KB を超える Object Store API 要求は、小数単位のない複数の要求として数えられます。Object Store API 要求は API を介して使用可能で、使用状況レポートで集約されます。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataGraph</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">DataGraph orchestration (DataGraph オーケストレーション): Anypoint DataGraph に対して実行された GraphQL API 要求のデータを取得するために、ソース API に対して Anypoint DataGraph により実行された API 要求</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">現在、オーケストレーションは使用状況レポートでは集約されていません。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">インテリジェントドキュメント処理 (IDP)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Intelligent Document Processing (IDP) Document Pages (インテリジェントドキュメント処理 (IDP) ドキュメントページ): IDP により処理された 1 つのページ。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">IDP ドキュメントアクションでは、複数のページを含むドキュメントを処理でき、各ページが個別に集計されます。RPA でドキュメントアクションが実行されると、ドキュメントページ数にも集計されるほか、対応する RPA Bot の分数がコンシュームされ、RPA プロセスの実行時間の対象となります。</p></td>
</tr>
</tbody>
</table>

## [](#anypoint-mq-使用状況)Anypoint MQ 使用状況

Anypoint MQ 使用状況レポートでは、テーブルおよびカードに次の情報が表示されます。

Business Group (ビジネスグループ)

キューを持つアプリケーションがデプロイされる、リソースを所有するビジネスグループ

Environment (環境)

キューを持つアプリケーションがデプロイされるビジネスグループ内の環境

Region id (リージョン ID)

キューを持つアプリケーションがデプロイされるリージョン

Object type (オブジェクト種別)

キューまたはメッセージエクスチェンジ

Object name (オブジェクト名)

キューまたはメッセージエクスチェンジの名前

Message units (メッセージ単位数)

(請求ではなく) レート制限で応答メッセージデータサイズを決定するために使用される、エンコードされたメッセージ文字数

Messages bytes (メッセージバイト数)

メッセージ単位数に基づく応答メッセージデータサイズ

API 要求

請求の月次クォータを計算するために使用される、コネクタまたは API を介した API コールの数

Messages received (受信メッセージ数)

受信したメッセージの数

Total Message units (メッセージ単位の合計数)

組織内のすべてのキューでのメッセージ単位の合計数

Total Messages bytes (メッセージバイトの合計数)

組織内のすべてのキューでのメッセージデータの合計数

Total API requests (API 要求の合計数)

組織内のすべてのキューでの API コールの合計数

Total Messages received (受信メッセージの合計数)

組織内のすべてのキューでの受信メッセージの合計数

ハイブリッドスタンドアロンデプロイメントのサイドローディングされたアプリケーションは、ⓘ アイコンと共に使用状況レポートに表示されます。サイドローディングされたアプリケーションを再デプロイすると、複数のレコードが使用状況レポートに表示されます。

## [](#api-experience-hub-使用状況)API Experience Hub 使用状況

API Experience Hub 使用状況レポートでは、テーブルおよびカードに次の情報が表示されます。

Salesforce 組織 ID

API がデプロイされている Salesforce 組織の OrgID

Salesforce ポータル名

API がデプロイされている Salesforce ポータルの名前

\# 承認されたアクセス権の要求

API に対する承認されたアクセス権の要求の合計数

承認されたアクセス権の要求の合計数

すべての Salesforce 組織における承認されたアクセス権の要求の合計数

## [](#api-governance-使用状況)API Governance 使用状況

API Governance 使用状況レポートでは、テーブルおよびカードに次の情報が表示されます。

ビジネスグループ

管理された API が含まれるビジネスグループ

\# 管理された API

指定したビジネスグループ内で管理された API の合計数

Maximum Number of Governed APIs (管理対象 API の最大数)

1 か月の特定の 1 時間内で管理された API の最大数

## [](#api-manager-使用状況)API Manager 使用状況

API Manager のデータは、2024 年 10 月から使用可能です。

API Manager 使用状況レポートでは、テーブルおよびカードに次の情報が表示されます。

ビジネスグループ

API が管理されているビジネスグループ

環境

API が管理されている環境種別

ランタイム

API のランタイム種別

\# 管理された API

指定したビジネスグループ、環境、およびランタイム内で管理された API の合計数

Maximum Number of Managed APIs (管理 API の最大数)

本番、本番前、および未分類 API (環境に関連付けられていない API) 内の API インスタンス

## [](#flex-gateway-使用状況)Flex Gateway 使用状況

Flex Gateway 使用状況レポートでは、テーブルおよびカードに次の情報が表示されます。

Business Group (ビジネスグループ)

Flex Gateway が登録されているビジネスグループ。

Gateway Type (ゲートウェイ種別)

Flex Gateway が登録されているゲートウェイ種別。

このメトリクスのデータは、2025 年 3 月から使用可能です。

Environment (環境)

Flex Gateway が登録されている環境。

登録

登録済み Flex Gateway の名前。

Data Egress (GB) (データエグレス (GB))

Flex Gateway エグレスによりアップストリームサービスに送信されたアウトバウンドデータの総量 (GB)。

このメトリクスのデータは、2025 年 3 月から使用可能です。

\# of API Calls (API コール数)

Flex Gateway 内にデプロイされた API により実行された API コールの合計数。

Total # of API Calls (API コールの合計数)

組織内のすべての登録済み Flex Gateway での API コールの合計数。

## [](#インテリジェントドキュメント処理-idp)インテリジェントドキュメント処理 (IDP)

IDP 使用状況レポートでは、テーブルおよびカードに次の情報が表示されます。

Business Group (ビジネスグループ)

ドキュメントが処理されたビジネスグループ

アクション ID。

処理されたアクションに関連付けられた ID

Action Version (アクションバージョン)

処理されたアクションに関連付けられたバージョン

実行種別

処理されたアクションに関連付けられた実行種別

Processed Pages (処理されたページ数)

処理されたページの合計数

## [](#mule-runtime-使用状況)Mule Runtime 使用状況

MuleSoft では、Mule フロー、Mule メッセージ、データスループットの使用状況データを取得しますが、このデータのすべてが使用状況レポートで集計されるわけではありません。

Mule メッセージの使用状況を追跡するために、ランタイムレポートでは Mule イベントソースが Mule メッセージをトリガーする回数を数えます。特定の日または月のこれらのメッセージの数をビジネスグループ、環境、およびアプリケーション別に参照できます。

使用量の計算では、MuleSoft は毎日および毎月のメッセージ数を測定して集約します。メッセージがトリガーされると、レポートではメッセージに対する変更が追跡されなくなります。これは、メッセージがアプリケーションのフロー内で処理されるためです。

データスループットとは、Mule アプリケーションを実行する Mule Runtime Engine のインフラストラクチャによって生成されたネットワーク I/O バイトの合計を指します。

使用量の計算では、MuleSoft は使用量を追跡して毎日および毎月の合計 GB を集約します。

US コントロールプレーンの一部のお客様に対して、MuleSoft では一定数の Mule フロー、Mule メッセージ、データスループット (ネットワーク I/O バイト数として測定) を割り当てる Anypoint Platform の価格設定およびパッケージモデルを提供しています。すべての種別の Mule フローおよびメッセージがパッケージの割り当て対象になるわけではありません。

### [](#mule-runtime-使用状況テーブル)Mule Runtime 使用状況テーブル

使用状況レポートのテーブルに表示される使用量情報は、ビューによって異なります。

#### [](#ビジネスグループの詳細)ビジネスグループの詳細

**\[Business Group Details (ビジネスグループの詳細)\]**​ タブを選択して表示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Business Group (ビジネスグループ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リソースを所有しているビジネスグループ。Runtime Fabric の場合、これは、Runtime Fabric インスタンスの作成時に使用されたビジネスグループです。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Environment Type (環境種別)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リソースが関連付けられている環境。</p>
</div>
<div class="paragraph">
<p>Runtime Fabric の場合、これは、Runtime Fabric インスタンスが関連付けられている環境です。Runtime Fabric インスタンスに関連付けられた本番環境がある場合、その本番環境は本番インタンスとみなされます。クラスター容量は、Runtime Fabric インスタンス内で本番前 (Sandbox) 環境と本番環境間で分割されません。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cluster (クラスター)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アプリケーション、ワーカー、ノードが含まれるクラスターまたは Runtime Fabric インスタンスの名前。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cluster Capacity (Millicores) (クラスター容量 (ミリコア数))</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric インスタンス内の各ノードの割り当て可能な CPU 容量。</p></td>
</tr>
</tbody>
</table>

#### [](#application-details-アプリケーション詳細)Application Details (アプリケーション詳細)

**\[Application Details (アプリケーション詳細)\]**​ タブを選択して表示します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Application (アプリケーション)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションの名前</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Business Group (ビジネスグループ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リソースを所有しているビジネスグループ。Runtime Fabric の場合、これは、Runtime Fabric インスタンスの作成時に使用されたビジネスグループです。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Deployment Type (デプロイメント種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションがデプロイされているランタイムプレーン: CloudHub (短縮表記: CH)、CloudHub 2.0 (短縮表記: CH2)、または Runtime Fabric (短縮表記: RTF)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Environment Type (環境種別)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションがデプロイされている本番前 (Sandbox) 環境または本番環境。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Cluster (クラスター)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ノードとアプリケーションが含まれる Runtime Fabric インスタンス。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CPU Limit (Millicores) (CPU 制限 (ミリコア数))</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">共有クラスターまたは Runtime Fabric インスタンス内でアプリケーションがバーストできる、ユーザーにより割り当てられた CPU の最大量。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">CPU Reserve (Millicores) (CPU 予約 (ミリコア数))</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Runtime Fabric クラスターまたはインスタンス内でユーザーがアプリケーション用として予約するために割り当てた CPU の量</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Flows (Mule フロー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">フロー数にワーカー数 (CloudHub) またはレプリカ数 (CloudHub 2.0 および Runtime Fabric) を乗じて計算される、Mule アプリケーション内のフローの総数。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule Messages (Mule メッセージ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーション内のインバウンドおよびアウトバウンド Mule メッセージの総数。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Data Throughput (GB) (データスループット (GB))</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Mule アプリケーションにより送信されたインバウンドおよびアウトバウンドデータの総量 (GB)。</p></td>
</tr>
</tbody>
</table>

### [](#mule-runtime-使用状況カード)Mule Runtime 使用状況カード

MuleSoft 使用状況レポートのカードには次が含まれます。

- [最大 Mule フロー数](#max-mule-flows)
- [総 Mule メッセージ数](#mule-messages)
- [本番の最大 CPU 制限](#max-cpu-prod)
- [本番前の最大 CPU 制限](#max-cpu-preprod)
- [本番の最大クラスター容量](#max-cluster-prod)
- [本番前の最大クラスター容量](#max-cluster-preprod)

### [](#max-mule-flows)最大 Mule フロー数

Mule フローは Mule アプリケーションの XML ​`<flow/>`​ 要素内で設定される論理操作のシーケンスです。ランタイムレポートでは、Mule イベントソースまたは APIkit ルート要求が含まれる、デプロイされて実行されている Mule アプリケーション内の Mule フローを追跡します。

通常、本番環境の Mule アプリケーションは複数の Mule フローとサブフローを使用して、アプリケーションを機能モジュール別またはエラー処理目的で分割します。たとえば、1 つの Mule フローでレコードを受信してデータを特定の形式に変換し、別のフローでそのデータを処理できます。

使用量の計算では、MuleSoft は、すべてのビジネスグループ、環境、アプリケーションの Mule フロー数を追跡します。1 日または 1 か月間の Mule フローの最大数はその日または月のピーク時間の使用量に基づいて特定されます。詳細な内訳を確認できるように、MuleSoft ではビジネスグループ、環境、アプリケーションごとのピーク時間の使用量が表示されます。

使用状況レポートでは、フロー数は、アプリケーション内のフロー数にワーカー数 (CloudHub) またはレプリカ数 (CloudHub 2.0 および Runtime Fabric) を乗じて計算されます。

#### [](#anypoint-platform-パッケージ割り当ての対象となる-mule-フローシナリオ)Anypoint Platform パッケージ割り当ての対象となる Mule フローシナリオ

次の Mule フローは割り当ての対象となります。

- [Mule イベントソース](https://docs.mulesoft.com/mule-runtime/latest/about-mule-event)​が含まれるフロー
- API 要求を処理する、​[APIkit キットによって生成されたフロー](https://docs.mulesoft.com/jp/apikit/latest/)​

Mule フローが請求の対象となるのは、Mule フローが含まれるアプリケーションがデプロイされ、実行されている場合のみです。

#### [](#イベントソースが含まれる-mule-フロー)イベントソースが含まれる Mule フロー

この Mule フローには最初の要素としてイベントソースが含まれています。この場合、​`listener`​ は割り当ての対象となります。

```xml
<flow name="test-flow" >
        <http:listener config-ref="cocheras-puerto-madero-api-httpListenerConfig" path="/daily-report"/>
         <logger level="INFO" message="#[output json --- attributes.queryParams]" />
</flow>
```

#### [](#イベントソースの例)イベントソースの例

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">Connector (コネクタ)</th>
<th class="tableblock halign-left valign-top">ソース</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">aggregators</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">aggregator-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">amqp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リスナー</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">apikit-odata</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">request-entity-collection-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">request-entity-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock">as2-mule4</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">as2-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">as2-mdn-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">non-repudiation-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">azure-service-bus-messaging</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">message-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">core</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">スケジューラー</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">db</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リスナー</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">email</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">listener-imap</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">listener-pop3</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">file</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リスナー</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ftp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リスナー</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ftps</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リスナー</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock">google-sheets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">new-row-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">new-spreadsheet-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">updated-row-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">http</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リスナー</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">ibm-mq</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リスナー</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">jms</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リスナー</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">kafka</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">batch-message-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">message-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">mllp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">mllp-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="4"><p class="tableblock">netsuite</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">deleted-object-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">modified-object-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">modified-record-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">new-record-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">pubsub</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">message-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="7"><p class="tableblock">salesforce</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">deleted-object-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">modified-object-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">new-object-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">replay-channel-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">replay-topic-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">subscribe-channel-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">subscribe-topic-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">sap</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">document-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">function-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">servicebus</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リスナー</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sftp</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リスナー</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">sockets</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リスナー</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">solace</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">queue-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">topic-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">sqs</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">receive-messages</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">receivemessages</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="3"><p class="tableblock">stripe</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">citizen-on-new-charge-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">on-new-charge-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">on-new-event-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">vm</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">リスナー</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">websocket</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">inbound-listener</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">outbound-listener</p></td>
</tr>
</tbody>
</table>

#### [](#apikit-によって生成されapikit-要求のルーティングに使用される-mule-フロー)APIkit によって生成され、APIkit 要求のルーティングに使用される Mule フロー

APIkit とは、API 仕様に基づいて最低限のセットの Mule フローを自動的に生成することによって API の実装を簡略化するツールです。各 APIkit ルーターエンドポイントは個別の Mule フローとみなされます。これらの Mule フローにはイベントソースはなく、特定の API メソッドおよびパスの HTTP 要求に使用されます。

次のフローでは、APIkit 要求をルーティングして ​`/reservation`​ パスで GET 要求を処理します。

```xml
<flow name="get:\reservation:cocheras-puerto-madero-api-config">
        <logger level="INFO" message="#[output json --- attributes.queryParams]" />
</flow>
```

#### [](#non-billable-flows)Anypoint Platform パッケージ割り当ての対象とならない Mule フロー

イベントソースがなく、APIkit 要求のルーティングに使用されない Mule フローは、Anypoint Platform パッケージ割り当ての請求対象になりません。これらの Mule フローは主にコードをモジュール化するために使用されます。

例:

```xml
2.a - Flow with only a logger component
<flow name="just-logging">
        <logger level="INFO" message="#[output json --- attributes.queryParams]" />
</flow>
```

### [](#mule-messages)総 Mule メッセージ数

Mule メッセージとは、アプリケーションで 1 つ以上の Mule フローを通過するデータ (ペイロードとその属性) です。Mule メッセージは、Mule フロー内のイベントソースがトリガーされたときに生成される Mule イベントの一部です。たとえば、Mule メッセージを構成する Mule イベントは、HTTP Listener が要求を受信したときや Scheduler コンポーネントが Mule フローの実行をトリガーするたびに作成されます。

Mule フロー内の Mule メッセージプロセッサー (コアコンポーネント、File Read 操作、HTTP Request 操作など) は、その設定に従って、Mule イベントに存在する Mule メッセージデータを取得、設定、処理できます。

Mule イベントは不変であるため、Mule メッセージを変更するたびに新しいインスタンスが作成されます。Mule メッセージを受信するフローの各プロセッサーは、メッセージペイロード (メッセージの本文) とメッセージ属性 (メッセージに関連付けられたメタデータ) で構成される新しい Mule メッセージを返します。

#### [](#billable-mule-messages)Anypoint Platform パッケージ割り当ての対象となる Mule メッセージシナリオ

Mule アプリケーションのフロー内のイベントソースがトリガーされると、イベントソース (HTTP Listener や Scheduler など) によって Mule メッセージをカプセル化する Mule イベントが生成されます。イベントソースによって生成された Mule メッセージは Anypoint Platform パッケージ割り当ての対象となります。接続された Mule フローの他のプロセッサーを通過するときに元のメッセージの処理中に作成されたそのメッセージの新しいインスタンスは Anypoint Platform パッケージ割り当ての対象となりません。

### [](#data-throughput)総データスループット

データスループットとは、Mule アプリケーションを実行する Mule Runtime サーバーのインフラストラクチャによって生成されたすべてのネットワーク I/O バイトを指します。これには、アプリケーションがそのビジネスロジックを実行するために生成するデータのほか、ログ、健全性チェック、監視トラフィックなど、内部運用ネットワークトラフィックが含まれます。たとえば、データスループットにはデータベースへのレコードの挿入や、ログの転送、コントロールプレーン接続、監視メトリクスの転送など、アプリケーションインフラストラクチャに関連付けられたネットワークトラフィックが含まれます。

## [](#オブジェクトストアの使用法)オブジェクトストアの使用法

Object Store v2 使用状況レポートでは、テーブルおよびカードに次の情報が表示されます。

Business Group (ビジネスグループ)

オブジェクトストアを持つアプリケーションがデプロイされる、リソースを所有するビジネスグループ

Environment (環境)

オブジェクトストアを持つアプリケーションがデプロイされるビジネスグループ内の環境

Region id (リージョン ID)

オブジェクトストアを持つアプリケーションがデプロイされるリージョン

Store (ストア)

API 要求に関連付けられたオブジェクトストアの名前

Effective API requests (有効な API 要求数)

クォータに対して単位を計算するために使用される、API 要求と、返されるキーのペイロードサイズおよび数

Total Effective API requests (有効な API 要求の合計数)

組織内のすべてのオブジェクトストアでの 2xx (成功) 応答を返す有効な API 要求の合計数

## [](#rtf-usage-metrics)Runtime Fabric 使用量メトリクス

Runtime Fabric の使用状況ダッシュボードでは、ハイブリッド環境のコア使用量を追跡、監視、管理できるほか、Runtime Fabric インスタンスとアプリケーションデプロイメントの詳細なメトリクスと分析が提供されます。

ビジネスグループで絞り込まれたクラスター容量メトリクスを表示できます。CPU 制限の集約をビジネスグループレベルで確認するには、​[使用状況レポートを CSV としてエクスポート](https://docs.mulesoft.com/jp/general/usage-reports#export-usage-reports)​します。CPU 制限は、関連付けられたビジネスグループと共に使用状況ダッシュボードにアプリケーションレベルで表示されます。これにより、最も多くの CPU を使用しているアプリケーションを特定できるため、必要に応じてアプリケーション設定を調整できます。

ダッシュボードでは、各アプリケーションでコンシュームされたコアとフローを並べて比較できるため、使用量および関連付けられた価格設定を把握できます。各アプリケーションでコンシュームされたコアとフローを並べて視覚化できます。使用状況レポートを CSV ファイルにエクスポートして各アプリケーションでコンシュームされたコアとフローを視覚化し、環境 ID およびビジネスグループごとにドリルダウンします。

クラスター容量メトリクスを請求に使用している場合、コア使用量からフロー使用量へのこの変換を使用すると、必要な変更をアプリケーションに加えることができるため、使用量ベースの価格設定に反復的に移行できます。これにより、インテグレーションニーズと共に拡張し、インフラストラクチャに結び付けられないより柔軟な価格設定モデルが提供されます。

### [](#フローメトリクスの-mule-バージョン要件)フローメトリクスの Mule バージョン要件

クラスター容量と CPU 制限に加えて、ほかの使用状況メトリクス (フロー、メッセージ、データスループットなど) も表示できます。Mule アプリケーションで準拠している​[サポート対象の Mule Runtime バージョン](https://docs.mulesoft.com/jp/general/usage-reports#supported-mule-runtime-versions)​が使用されていることを確認します。

### [](#runtime-fabric-エージェントのバージョンおよび設定要件)Runtime Fabric エージェントのバージョンおよび設定要件

クラスター容量メトリクスを追跡に使用している場合、追加の設定要件が適用されます。この要件は、CPU 制限メトリクスの正確な追跡には適用されません。

- Runtime Manager エージェントのバージョンは 2.7.0 以降である必要があります。
    
    詳細は、[Upgrading Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/upgrade-index)を参照してください。
- Helm ベースの Runtime Fabric インストールを使用している場合、​`NODE_WATCHER`​ パラメーターが有効になっていることを確認します。
    
    `NODE_WATCHER`​ の有効化についての詳細は、​[「省略可能なパラメーター」](https://docs.mulesoft.com/runtime-fabric/latest/install-helm#optional-parameters)​を参照してください。

この設定は Runtime Fabric エージェントにのみ適用され、アプリケーションには影響しません。クラスター容量と CPU 制限のメトリクスを追跡するためにアプリケーションに対してアクション (再デプロイや再起動) を実行する必要はありません。

### [](#rtf-compliance-tracking)使用量メトリクスを使用した Runtime Fabric コンプライアンス追跡

正確な使用量メトリクス測定を行うには、クラスターとアプリケーションの設定を調整する必要があります。ユースケースに応じてコントラクトガバナンスのルート組織レベルで CPU 制限メトリクスまたはクラスター容量メトリクスを引き続き使用できます。

これらの推奨事項は、メトリクスを正確に測定するのに役立つ場合があります。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">CPU 制限</th>
<th class="tableblock halign-left valign-top">クラスター容量</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>各アプリケーションには、ワークロード要件に応じて可変の CPU 割り当てが必要です。開発中に Anypoint Monitoring を使用してアプリケーションの CPU 使用量を分析し、適切な CPU 制限と CPU 予約の設定を特定します。</p>
</li>
<li>
<p>Runtime Manager では、CPU 制限設定は基盤となる Runtime Fabric インスタンスの使用可能なクラスター容量にデフォルトで設定されます。デプロイメント中に CPU 制限設定を明示的に変更しない場合、これにより、アプリケーションに対して報告される CPU 制限の使用量が大きくなる可能性があります。正確な CPU 制限メトリクスを得るには、アプリケーションの CPU 制限設定がアプリケーションのパフォーマンスに基づいて適切な値で更新されることを確認します。</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>Runtime Fabric インスタンスは、アプリケーションと Runtime Fabric コアサービスワークロードの名前空間分離とノード分離の両方を備えた共有 Kubernetes クラスターにインストールできます。これらの分離は、Kubelet サーバーから取得されるクラスター容量メトリクスに反映されません。このメトリクスをコンプライアンスに使用するには、Runtime Fabric インスタンス専用のクラスターを使用して正確な測定を行います。</p>
</li>
<li>
<p>クラスターがハイパースレッドや計算コアの仮想化を使用して再設定されている場合や、高度なクラスター管理用のシステムノードがある場合、MuleSoft はクラスター容量メトリクスに対するこれらの設定の使用の影響を考慮できません。これらの設定が必要であり、クラスター容量メトリクスを使用する場合、アカウントチームに連絡して正確なコンプライアンス監査を行ってください。</p>
</li>
</ul>
</div></div></td>
</tr>
</tbody>
</table>

詳細は、​[「MuleSoft ライセンスコンプライアンス」](https://docs.mulesoft.com/runtime-fabric/latest/limitations-self#license-compliance)​を参照してください。

### [](#max-cpu-prod)本番の最大 CPU 制限

CPU 制限ベースの使用量をアプリケーション ID ごとにドリルダウンして追跡し、次のメタデータを使用してグループ化できます。

- Runtime Fabric クラスター名
    
    基盤となるクラスターに、拡張するための十分な容量があるかどうかを追跡します。
- ビジネスグループ
    
    ビジネスグループごとに使用量を表示します。
- ルート組織
    
    コア使用量を監視して、合計エンタイトルメントを超えないようにします。
    
    クラスター容量メトリクスは、ルート組織レベルでのみ使用できます。

本番の最大 CPU 制限は、アプリケーションが本番ランタイムプレーンにデプロイされて実行されている場合に使用できる CPU の最大量です。CPU 数はワーカーノードで共有されます。同じアプリケーションのワーカーセットの各メンバーは、異なる CPU 制限値を持つことができます。自動スケールポリシー (実装されている場合) は、30 分ごとに実行できます。これは、アプリケーションデプロイメントのワーカーまたはレプリカ数と CPU 制限に影響する可能性があります。

データは 1 時間ごとに取得されますが、max (最大) メトリクスは、この例で示されているとおり、日および月単位で追跡されます。

### [](#example)例

次に、2 つのアプリケーションの例を示します。

App1 の CPU 制限は 1 ずつで、ワーカー数の範囲は 1 ～ 3 です。

App2 の CPU 制限は 1 ずつで、ワーカー数の範囲は 2 ～ 5 です。

00:00 分に取得されたデータ:

- App1: sum(1,1,1) = 3
- App2: sum(1,1,1,1,1) = 5
- 取得された Max (最大) メトリクス = 8 個の集約された CPU 制限

CPU 制限が 2 でワーカーの範囲が 1 ～ 6 の App1 を 00:45 分に再デプロイメント:

- App1: sum(1,1,1,2,2,2) = 9
- App2: sum(1,1,1,1,1) = 5

時間 01:00 分:

- App1: sum(2,2,2,2,2,2) = 12
- App2: sum(1,1,1,1,1) = 5
- 取得された Max (最大) メトリクス = 17 個の集約された CPU 制限
- (使用状況ダッシュボードに報告されない) 特定の時間のルート組織:
    
    最大同時実行の制限の CPU = 17
- 特定の日のルート組織:
    
    最大同時実行の制限の CPU = 17
- 特定の月のルート組織:
    
    最大同時実行の制限の CPU = 17

02:00 分以降に App2 が 3 個のワーカーに自動スケールダウン:

- App1: sum(2,2,2,2,2,2) = 12
- App2: sum(1,1,1) = 3
- Max (最大) メトリクス = 15 CPU 制限集約
- (使用状況ダッシュボードに報告されない) 特定の時間のルート組織:
    
    最大同時実行の制限の CPU = 15
- 特定の日のルート組織:
    
    最大同時実行の制限の CPU = 17
- 特定の月のルート組織:
    
    最大同時実行の制限の CPU = 17

### [](#max-cpu-preprod)本番前の最大 CPU 制限

本番前 (Sandbox) の最大 CPU 制限は、アプリケーションが本番前環境にデプロイされて実行されている場合に使用できる CPU の最大量です。

CPU 制限ベースの使用量をアプリケーション ID ごとにドリルダウンして追跡し、次のメタデータを使用してグループ化できます。

- Runtime Fabric クラスター名
    
    基盤となるクラスターに、拡張するための十分な容量があるかどうかを追跡します。
- ビジネスグループ
    
    ビジネスグループごとに使用量を表示します。
- ルート組織
    
    コア使用量を監視して、合計エンタイトルメントを超えないようにします。
    
    クラスター容量メトリクスは、ルート組織レベルでのみ使用できます。

データは 1 時間ごとに取得されますが、max (最大) メトリクスは、この​[例](#example)​で示されているとおり、毎日および毎月追跡されます。

アプリケーションが本番前環境から本番環境に移行されると、そのアプリケーションの CPU 制限設定は、本番前環境と本番環境の両方の毎日の max (最大) メトリクスで考慮されます。

### [](#max-cluster-prod)本番の最大クラスター容量

最大クラスター容量は、クラスター設定によって異なります。

データは 1 時間ごとに取得されますが、max (最大) メトリクスは、この​[例](#example)​で示されているとおり、毎日および毎月追跡されます。

単一のノードを記述すると、その CPU 容量は ​`Allocatable:cpu:`​ 項目から派生します。クラスターの合計 CPU 容量は、ワーカーノードのそれらのすべての ​`Allocatable:cpu:`​ 値 (ミリコア数) の合計です。これらのワーカーノードは、​`node-role.kubernetes.io/master`​、​`node-role.kubernetes.io/control-plane`​、​`node-role.kubernetes.io/ingress`​、または ​`rtf.mulesoft.com/ingress`​ の表示ラベルがないノードです。

[Kubernetes (K8s) Best Practices for Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/rtf-k8s-practices)を参照してください。

### [](#max-cluster-preprod)本番前の最大クラスター容量

最大クラスター容量は、クラスター設定によって異なります。

データは 1 時間ごとに取得されますが、max (最大) メトリクスは、この​[例](#example)​で示されているとおり、毎日および毎月追跡されます。

単一のノードを記述すると、その CPU 容量は ​`Allocatable:cpu:`​ 項目から派生します。クラスターの合計 CPU 容量は、ワーカーノードのそれらのすべての ​`Allocatable:cpu:`​ 値 (ミリコア数) の合計です。これらのワーカーノードは、​`node-role.kubernetes.io/master`​、​`node-role.kubernetes.io/control-plane`​、​`node-role.kubernetes.io/ingress`​、または ​`rtf.mulesoft.com/ingress`​ の表示ラベルがないノードです。

[Kubernetes (K8s) Best Practices for Runtime Fabric](https://docs.mulesoft.com/runtime-fabric/latest/rtf-k8s-practices)を参照してください。

### [](#exclude-node)Runtime Fabric クラスター容量からノードを除外する

Mule アプリケーションを実行することを目的としていないノードは、次の手順に従って Runtime Fabric クラスターの容量レポートから除外します。

1. 表示ラベル ​`rtf.mulesoft.com/non-worker`​ をノードに適用します。これにより、追加の Mule アプリケーションがそのノードでスケジュールされなくなります。
2. ノードで現在実行されている Mule アプリケーションがないことを確認します。Mule アプリケーションが検出されなければ、ノードが容量レポートから除外されます。
3. Runtime Fabric エージェントのバージョンが 2.10.0 以上であることを確認します。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">正確な測定を行うには、Runtime Fabric インスタンス専用のクラスターを使用します。</td></tr></tbody></table>

## [](#関連情報)関連情報

- [使用状況レポート](https://docs.mulesoft.com/jp/general/usage-reports)