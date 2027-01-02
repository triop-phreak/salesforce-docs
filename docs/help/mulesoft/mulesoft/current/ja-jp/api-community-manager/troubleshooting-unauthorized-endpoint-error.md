---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0d39108549ab4ddc2026293575b30b1a7bf609aa8ee8f642930735392fdbdb65
title: 「Unauthorized endpoint (未承認エンドポイント)」エラー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-community-manager/troubleshooting-unauthorized-endpoint-error.md
canonical_url: https://docs.mulesoft.com/jp/api-community-manager/troubleshooting-unauthorized-endpoint-error
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 988b6c68705cb480a465a51f338ed9e7913b996121981d5c98397a0c61007228
description: MuleSoft Documentation Site
products:
  - API コミュニティマネージャー
latest: true
---
# 「Unauthorized endpoint (未承認エンドポイント)」エラー

コンソールから実際のエンドポイントを呼び出したときに​**「Unauthorized endpoint (未承認エンドポイント)」**​エラーが表示される場合は、次の手順に従います。

1. Salesforce の \[設定\] を開きます。
2. コミュニティのコンテンツセキュリティポリシー (CSP) 信頼済みサイトリストを開きます。
3. リストにエンドポイントサイトドメインが含まれていることを確認します。

コンソールはユーザーのブラウザーで動作し、信頼済みエンドポイントサイトのみを呼び出すことができます。