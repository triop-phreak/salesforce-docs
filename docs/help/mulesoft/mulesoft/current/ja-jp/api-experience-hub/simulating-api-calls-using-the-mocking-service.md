---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 41db796b8b5782c32292acd9aa81f89f7ba004efa89c873bfb95ed870eaa7b91
title: モッキングサービスを使用した API コールのシミュレーション
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-experience-hub/simulating-api-calls-using-the-mocking-service.md
canonical_url: https://docs.mulesoft.com/jp/api-experience-hub/simulating-api-calls-using-the-mocking-service
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 13456b6ee65929a7cd45e8fcc0818d89f81b034b058581350e77c6b26bf84c11
description: MuleSoft Documentation Site
products:
  - API Experience Hub
latest: true
---
# モッキングサービスを使用した API コールのシミュレーション

API へのコールをシミュレーションするには、ポータルの API Console でモッキングサービスを使用します。モッキングサービスは、API の開発やテストの役立つシミュレーションサービスを生成できる Anypoint の機能です。これらのモックサーバーでは、要求を受け入れて応答を提供するアクションが開始されます。モッキングサービスでは、実際の API の機能が複製されます。

## [](#始める前に)始める前に

1 つ以上のエンドポイントと 1 つのメソッドが含まれる API 仕様が必要です。

## [](#内部-url-を使用して-api-へのコールをシミュレーションする)内部 URL を使用して API へのコールをシミュレーションする

内部 URL にアクセスするには、要求 URL の一部として認証ヘッダーを指定する必要があります。認証ヘッダーを指定せずに API をテストするには、このプロジェクト用のモッキングサービス公開 URL を生成します。モッキングサービスは、​**\[Try it (試す)\]**​ ペインで選択されたサーバーです。

1. **\[Home (ホーム)\]**​ または ​**\[APIs (API)\]**​ ページで、REST API を選択します。
2. **\[API specification (API 仕様)\]**​ タブを選択します。
3. `[GET]`​ などのメソッドをクリックします。
4. **\[Documentation (ドキュメント)\]**​ ペインで、要求および応答データを確認します。
5. **\[Try it (試す)\]**​ ペインで、テストするクエリパラメーターを入力します。
    
    クエリパラメーターは名前と値のペアとして入力できます。
6. **\[Send (送信)\]**​ をクリックします。
    
    API Console に、API で指定した HTTP 戻りコードが表示されます。または、要求 URL をコピーして API をテストし、Web ブラウザーまたは Postman に貼り付けることができます。

## [](#関連情報)関連情報

- [API Console の使用](https://docs.mulesoft.com/jp/api-experience-hub/using-the-api-console)