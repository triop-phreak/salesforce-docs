---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1304ed0c0b111830fee0130771a608ef6a2b61cb6f1c3c4fc187c1a43a2c5ca9
title: アクセス要求の承認または拒否
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/manage-client-apps-latest-task.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/manage-client-apps-latest-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 27a8de278fd31f661131be6870c3afc042ef4de4b494fa6c547066e6dce7dfd3
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# アクセス要求の承認または拒否

ユーザーは Anypoint Exchange から API インスタンスへの​[アクセス権を要求](https://docs.mulesoft.com/jp/exchange/to-request-access)​した後に、API Manager からの要求を手動で承認または拒否できます。

## [](#タスクの前提条件)タスクの前提条件

要求を手動で承認または拒否するには、以下が必要です。

- アプリケーションの SLA 層を設定済み
- 組織のシステム管理者、API Manager 環境システム管理者、または「Manage Contracts (コントラクトの管理)」権限

## [](#要求を手動で承認する)要求を手動で承認する

API へのアクセス要求を承認または拒否するには、次の手順を実行します。

1. **\[Anypoint Platform\]**​ > ​**\[API Manager\]**​ に移動します。
2. **\[API Administration (API 管理)\]**​ で、アクセス権を要求している API インスタンスの名前をクリックします。
3. **\[Contracts (コントラクト)\]**​ をクリックします。
    
    要求が表示されます。
4. **\[Approve (承認)\]**​ または ​**\[Reject (拒否)\]**​ をクリックして、アクセス要求を承認または拒否します。

## [](#関連情報)関連情報

- [Exchange からの API インスタンスへのアクセス権の要求](https://docs.mulesoft.com/jp/exchange/to-request-access)
- [API インスタンスコントラクトの削除](https://docs.mulesoft.com/jp/api-manager/latest/remove-client-app-latest-task)
- [クライアントアプリケーションのクライアント ID とクライアントシークレットログイン情報の取得](https://docs.mulesoft.com/jp/api-manager/latest/access-client-app-id-task)