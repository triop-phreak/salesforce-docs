---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f02066139ac3c886b0d67314955404cc0ff3eec42fb5c1505c5eac1e37e72594
title: Asana Connector リファレンス
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/composer-salesforce/ms_composer_asana_reference.md
canonical_url: https://docs.mulesoft.com/jp/composer-salesforce/ms_composer_asana_reference
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 491d7987c0eaea1ebaba2bc0d9ad5eb012788fa23ae48e7aec344158169e9be2
description: MuleSoft Documentation Site
products:
  - Composer for Salesforce
latest: true
---
# Asana Connector リファレンス

Asana は、あらゆる規模のチームが日常業務、スケジュール、成果物を管理できるようにする SaaS ベースのプロジェクト管理ツールです。

## [](#connections-接続)Connections (接続)

include:composer::\_partials/connection-definition.adoc\[\]

include:composer::\_partials/connection-name.adoc\[\]

+

定期的に使用していない場合、古い接続が期限切れになることがあります。Asana によって、接続が有効な時間が設定されます。

Username (ユーザー名)

Asana にログインするために使用する OAuth ユーザー名。

Password (パスワード)

Asana にログインするために使用する OAuth パスワード。

## [](#トリガー)トリガー

include:composer::\_partials/trigger-definition.adoc\[\]

New or updated task (新規または更新されたタスク)

タスクが作成されたとき、または既存のタスクが更新されたときに起動します。

### [](#polling-frequency-ポーリング頻度)Polling Frequency (ポーリング頻度)

include:composer::\_partials/polling-frequency.adoc\[\]

## [](#アクション)アクション

include:composer::\_partials/action-definition.adoc\[\]

Create new task (新規タスクの作成)

新しいタスクレコードを作成します。

新しいタスクレコードを作成する場合、ユーザー ID とタスク ID の両方の値をソースシステムに保存し、それをタスクレコードの更新時に使用します。

Update task (タスクの更新)

完了して更新されたタスクレコードを返します。

カードにコンポーネントを追加します。

タスクにコメントして、質問したり、追加情報を提供したり、インサイトを提供したりします。コメントはカードに表示されます。

## [](#カスタム項目)カスタム項目

カスタム項目はサポートされていません。MuleSoft Composer を使用して、Asana レコードで設定したアクションとトリガーの標準項目値にアクセスできます。

include:composer::\_partials/see-also.adoc\[\]