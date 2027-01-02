---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 59e92440ec57e38f3aebb14d7098db08066bfdaa68bf3177f6ae852cbb4047f7
title: API Manager における API インスタンスの廃止
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/deprecate-api-latest-task.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/deprecate-api-latest-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1501feb195a6718db3dbac98ac1f04d36da72f34c66ec088340bd6c3aa9fe7a7
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# API Manager における API インスタンスの廃止

API のコンシューマーを更新されたインスタンスに移行する間、開発者が古い API インスタンスにアクセスするためのサインアップを行わないようにすることができます。API 管理者は、API を非推奨としてマークし、開発者がポータルページからアクセスを要求するための招待を削除します。既存のアプリケーションのコントラクトはアクティブなままですが、その API インスタンスの新しいコントラクトは作成できません。非推奨の API には、すべての場所で非推奨であることを示すインジケーターが表示されます。検索結果のバッジは、インスタンスが非推奨であることを示します。

1. **\[Anypoint Platform\]**​ > ​**\[API Manager\]**​ に移動します。
2. **\[API Administration (API 管理)\]**​ で、非推奨にする API インスタンスの名前をクリックします。
3. **\[Actions (アクション)\]**​ > ​**\[Deprecate API (API の非推奨化)\]**​ を選択します。
4. **\[Ok\]**​ をクリックします。
    
    これで、この API は非推奨になりました。

## [](#関連情報)関連情報

- [API などのアセットの共有について](https://docs.mulesoft.com/jp/exchange/to-create-an-asset)
- [API へのアクセスを要求する方法](https://docs.mulesoft.com/jp/exchange/to-request-access)