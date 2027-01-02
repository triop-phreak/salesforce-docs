---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 92f8937f674ce1b87aeb6fc0d2b79e6b4fceba69bb48dc4bac33310271d2ec5b
title: 同期集約と非同期集約の比較
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/aggregators-module/latest/aggregators-sync-async.md
canonical_url: https://docs.mulesoft.com/jp/aggregators-module/latest/aggregators-sync-async
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 867a1a2b5ff948f9e027aae080f5fdaae7ec00b6a2f90567634e6dab7155c0e0
description: MuleSoft Documentation Site
products:
  - Aggregators Module
release: "1.1"
latest: true
---
# 同期集約と非同期集約の比較

集約は、リストに追加される新しい要素に基づいて完了するか (最大サイズが指定されている場合)、タイムアウトや期間の完了によって完了します。要素のリストを使用して実行するコンポーネントのチェーンは集約の種別によって決まるため、これは重要です。 集約完了のトリガーには、同期と非同期の 2 つがあります。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">アグリゲーターに関連付けられた各時間カウンターは、グループの最初のメッセージが到着した瞬間から計数を開始します。集約が完了すると、カウンターはリセットされ、次の要素の到着を待ちます。<br>単一グループのアグリゲーター (時間ベースおよびサイズベースのアグリゲータースコープ) の場合、時間カウンターは 1 つのみですが、グループベースのアグリゲーターの場合、グループごとに 1 つのカウンターがあります。</td></tr></tbody></table>

## [](#同期集約)同期集約

新しい要素が到着したことで完了した集約の場合 (同期)、次のうち少なくとも 1 つの動作が発生します。

- アグリゲータースコープが ​**\[Aggregation complete (集約完了)\]**​ ルートで設定されている場合、そのルート内のコンポーネントは、集約された要素のリストであるペイロードを使用して実行されます。
- アグリゲータースコープに、参照されている ​**\[Aggregator listener (アグリゲーターリスナー)\]**​ がある場合、そのリスナーが属するフローは、集約された要素のリストであるペイロードを使用して実行されます。

## [](#非同期集約)非同期集約

期間が終了したまたはタイムアウトに達したことで完了した集約の場合 (非同期)、次の 1 つの動作が発生する可能性があります。アグリゲータースコープに、参照されている ​**\[Aggregator listener (アグリゲーターリスナー)\]**​ があり、リスナーでタイムアウト集約を受け入れている場合、そのリスナーが属するフローは、集約された要素のリストをペイロードとして実行します。  

## [](#アグリゲーターを使用する-mule-アプリケーションの処理ロジックの配置)アグリゲーターを使用する Mule アプリケーションの処理ロジックの配置

アグリゲーターを使用する Mule アプリケーションを作成する場合、処理ロジックを次のように配置します。

- 集約が時間に依存する場合、​**\[Aggregation listener (集約リスナー)\]**​ をソースとする異なるフローに処理ロジックを追加します。
- 到達したサイズに依存する場合、​**\[Aggregation complete (集約完了)\]**​ ルートに処理ロジックを追加します。
- 時間とサイズの両方に依存する場合は、次のように配置します。
    
    - ソースのないサブフローにメインロジックを追加します。​**\[Is aggregation complete (集約完了)\]**​ 属性で、集約が終了した方法が示されます。
    - **\[Aggregation complete (集約完了)\]**​ ルート内のメインロジックフローに ​**Flow reference**​ コンポーネントを追加します。サブフローがこのフロー参照により実行される場合、​**\[Is aggregation complete (集約完了)\]**​ 属性は ​`true`​ になります。
    - アグリゲーターをリスンし、タイムアウトグループを受け入れる ​**\[Aggregation listener (集約リスナー)\]**​ を使用する別のフローを追加します。リスナーの後に、メインロジックサブフローをコールする ​**Flow reference**​ コンポーネントを続けます。この場合、​**\[Is aggregation complete (集約完了)\]**​ 属性は ​`false`​ になります。

## [](#関連情報)関連情報

- [Aggregators Module リファレンス](https://docs.mulesoft.com/jp/aggregators-module/latest/aggregators-module-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)