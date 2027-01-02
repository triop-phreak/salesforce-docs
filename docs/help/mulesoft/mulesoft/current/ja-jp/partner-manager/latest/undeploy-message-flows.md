---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 8b941a553eebcb97f325f217a8cc69b3531bbbdde47432bde33464323753f077
title: メッセージフローのアンデプロイ
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/undeploy-message-flows.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/undeploy-message-flows
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4a4312e32dbe7ec5323471429d53a8fd9dc4d615323e564d3d8178413f64239d
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# メッセージフローのアンデプロイ

メッセージフローをアンデプロイすることで今後のメッセージが処理されないようにできたり、不要になったメッセージフローによってコンシュームされているリソースを回復したりできます。

Sandbox 環境または本番環境からメッセージフローをアンデプロイできます。このプロセスには約 5 分かかります。この間、​`Deploy`​ や ​`Delete`​ などのアクションは実行できません。

<table><tbody><tr><td class="icon"><i class="fa icon-important" title="Important"></i></td><td class="content">アンデプロイメント処理中に、Anypoint Partner Manager からログアウトしたりブラウザーウィンドウを閉じたりしないでください。</td></tr></tbody></table>

メッセージフローをアンデプロイする手順は次のとおりです。

1. サイドバーで、​**\[Message Flows (メッセージフロー)\]**​ を選択します。
2. リストからメッセージフローを選択して ​**\[メッセージフロー (アンデプロイ)\]**​ をクリックします。

Partner Manager は、Mule にデプロイされているいずれかのアプリケーションがアンデプロイメントの結果として孤立しないかどうかを確認します。そして Partner Manager は、コンシュームしていたリソースを解放するために孤立したアプリケーションをクリーンアップします。

## [](#関連情報)関連情報

- [メッセージフローのデプロイとテスト](https://docs.mulesoft.com/jp/partner-manager/latest/deploy-message-flows)
- [インバウンドメッセージフローの作成](https://docs.mulesoft.com/jp/partner-manager/latest/create-inbound-message-flow)
- [アウトバウンドメッセージフローの作成](https://docs.mulesoft.com/jp/partner-manager/latest/create-outbound-message-flow)