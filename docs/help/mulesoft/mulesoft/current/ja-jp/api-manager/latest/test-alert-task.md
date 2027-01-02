---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 330e677f2c16ce679611ba23670548721636a3ef088d77581f5da75e53b01cf9
title: API アラートのテスト
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-manager/latest/test-alert-task.md
canonical_url: https://docs.mulesoft.com/jp/api-manager/latest/test-alert-task
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 04ab08eab20334c1467753a94f734d5742cc75be3479a033e5d4550024a6c314
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
# API アラートのテスト

この手順では、要求数アラートをテストする方法について説明します。この手順では、次の準備が必要です。

1. API をデザインします。
2. API を Exchange にパブリッシュします。
3. API Manager で、Exchange から API を管理します。
4. API インスタンスのプロキシを CloudHub にデプロイします。
5. 連続する 1 分以上の要求数が 1 より大きくなるように、レート制限ポリシーを API に適用します。
6. アラートの追加方法についてのトピックで説明したようにアラートを追加します。
7. API をコールします。
8. API を 2 回再コールします (ページを再読み込み)。API をコールして 1 分以内に再コールすると ​`API calls exceeded`​ が表示されることを確認します。1 分以内にさらにページの再読み込み操作を行っても効果はありません。
9. アラートを追加したときにメール通知で選択したユーザーが、実際にメール通知を受信することを確認します。
10. アラートが解決されたことを確認します。

## [](#関連情報)関連情報

- [API アラートの追加](https://docs.mulesoft.com/jp/api-manager/latest/add-api-alert-task)
- [Create and Publish an API Specification or API Fragment (API 仕様または API フラグメントの作成とパブリッシュ)](https://docs.mulesoft.com/design-center/design-create-publish-api-specs)