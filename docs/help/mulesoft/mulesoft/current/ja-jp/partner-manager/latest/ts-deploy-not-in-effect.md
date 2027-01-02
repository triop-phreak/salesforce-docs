---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: da585bfa3a3fec9601e9e0475d99cb6bd4e9eb5a07c4fd4a6cc6e41dc6a7cc47
title: 更新されたメッセージフロー設定は、ランタイム B2B インテグレーションアプリケーションでは有効になりません。
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/ts-deploy-not-in-effect.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/ts-deploy-not-in-effect
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4cb132d87cc639d2b0fc265c8e5e969b87b96c21a277bedcbb7d6a297abe19a7
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# 更新されたメッセージフロー設定は、ランタイム B2B インテグレーションアプリケーションでは有効になりません。

Anypoint Partner Manager の使用を続行するときは、以前にデプロイしたメッセージフローに関連付けられた設定を更新する必要がある場合もあります。 たとえば、設定を更新した後で、メッセージフローが依然として以前の、つまり古い一連の設定で実行されていることがあります。

## [](#原因)原因

次のいずれかの状況でこのようなエラーが発生する可能性があります。

- メッセージフローの設定に変更を加えた後にメッセージフローをデプロイしていない可能性があります。
- Anypoint Partner Manager からの変更が B2B インテグレーションアプリケーションで反映される 5 分の同期期間がまだ終了していない可能性があります。

## [](#解決策)解決策

変更したメッセージフローをデプロイするか、同期期間が完了するまで待機します。

### [](#変更したメッセージフローをデプロイする)変更したメッセージフローをデプロイする

メッセージフローの設定に変更を加えた後で、B2B インテグレーションアプリケーションで新しい設定を有効にするにはデプロイする必要があります。

変更を加えた後でメッセージフローをデプロイする手順は、次のとおりです。

1. Anypoint Partner Manager 環境 (Sandbox または本番環境) 内で、<ホスト名> のプロファイルを選択します。
2. **\[Message Flows (メッセージフロー)\]**​ を選択します。
3. 名前でメッセージフロー検索します。
4. メッセージフローが見つかったら、メッセージフローカードをクリックして開きます。
5. インターフェースに表示されるフローの各セクションでその横に緑のチェックマークが表示されていることを確認し、\[Deploy (デプロイ)\] をクリックして設定を Mule にデプロイします。
6. 新しいデプロイメントをトリガーする必要な理由を入力し、プロセスが完了するまで待機します。

デプロイメントが正常に完了したら、Anypoint Partner Manager によって成功した通知で応答されます。

### [](#すべての変更の同期期間が完了するまでの待機)すべての変更の同期期間が完了するまでの待機

Mule Runtime で実行されているランタイム B2B インテグレーションアプリケーションは、Anypoint Partner Manager コントロールプレーンから 5 分間隔で最新の設定を受信します。

Partner Manager でメッセージフローの設定に変更を加えてデプロイしたタイミングによっては、変更がランタイムで有効になるまで最大 5 分かかる場合があります。