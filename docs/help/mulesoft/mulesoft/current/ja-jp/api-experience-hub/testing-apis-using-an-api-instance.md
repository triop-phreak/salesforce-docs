---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: e34f69b43169d4e838ce30653657f05cb2ed6d5de364ab6e2ace587d97f80f62
title: API インスタンスを使用した API のテスト
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-experience-hub/testing-apis-using-an-api-instance.md
canonical_url: https://docs.mulesoft.com/jp/api-experience-hub/testing-apis-using-an-api-instance
source_site: docs.mulesoft.com
content_type: documentation
content_hash: dbbfff46ba4693b2bd93ea234488a685566a2f2ffb9019c417175f16a565e75d
description: MuleSoft Documentation Site
products:
  - API Experience Hub
latest: true
---
# API インスタンスを使用した API のテスト

API Console では、API インスタンスをサーバーとして使用して API をテストできます。API インスタンスを使用すると、要求を送信し、実際のデータを含む応答を取得することで、サーバーと対話できます。

## [](#始める前に)始める前に

1 つ以上のエンドポイントと 1 つのメソッドが含まれる API 仕様が必要です。

## [](#インスタンスを使用して-api-をテストする)インスタンスを使用して API をテストする

1. **\[Home (ホーム)\]**​ または ​**\[APIs (API)\]**​ ページで、REST API を選択します。
2. **\[API specification (API 仕様)\]**​ タブを選択します。
3. **\[Specification (仕様)\]**​ ペインで、​`get`​ などのメソッドをクリックします。
4. **\[Try it (試す)\]**​ ペインで、​**\[Select Server (サーバーの選択)\]**​ オプションからインスタンス URL を選択します。
5. テストするクエリパラメーターを入力します。
6. **\[Send (送信)\]**​ をクリックしてデータを API に送信します。
7. API から返された応答を確認します。