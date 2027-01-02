---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 15a7ed72702d70fd98af9d6e154882b6b1724b9006a98a82df55b25cc864d8c3
title: REST API のデータのシミュレーション
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/exchange/ex2-to-simulate-api-data.md
canonical_url: https://docs.mulesoft.com/jp/exchange/ex2-to-simulate-api-data
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1b12184fa98547def467719dc76fe8d7baa55bea491f7687917da0ce91aee14f
description: MuleSoft Documentation Site
products:
  - Exchange
latest: true
---
# REST API のデータのシミュレーション

Exchange では、OAS または RAML REST API をテストするためのシミュレーションデータを提供できます。シミュレーションデータは、モッキングサービス機能で提供されます。

次の例は、モッキングサービスが REST API のデータをどのようにシミュレーションするのかを示しています。

- アセット詳細画面の右側に表示される API Console 内。モッキングサービスでは、シミュレーションデータを API 関数に追加し、そのデータを使用して API をテストできます。
    
    ![API Console 内のモッキング](/mulesoft/current/ja-jp/exchange/_images/exchange-rest-api-mocking-service.png)
    
    このページには 2 つの URL が表示されます。左の URL は Design Center でも使用され、公開されています。右の URL は Exchange のみで使用され、認証が必要です。
- API の各バージョンのインスタンスとしてリストされる。
    
    ![バージョン内のモッキングインスタンス](/mulesoft/current/ja-jp/exchange/_images/exchange-patch-version-mocking.png)
- モッキングサービス URL がリストされる ​**\[API instances (API インスタンス)\]**​ ページにリストされる。
    
    ![\[API Instances (API インスタンス)\] のモッキングサービス URL](_images/ex2-api-instances.png)

## [](#api-でシミュレーションデータを受け入れる)API でシミュレーションデータを受け入れる

1. \[Design Center\] > \[API Specification (API 仕様)\] から、実装で返されるサンプルデータを指定します。または、テキストエディターで OAS (Swagger) 仕様を作成し、そこにサンプルデータを追加することもできます。
2. REST 仕様で、成功した API コールの HTTP 状況コードを指定します。

## [](#シミュレーションデータで-rest-api-をテストする)シミュレーションデータで REST API をテストする

1. Exchange で、REST API をクリックします。
2. **\[GET\]**​ などの関数をクリックします。
3. 画面の右側の API Console で、​**\[Send (送信)\]**​ をクリックしてシミュレーションデータを API に送信します。
    
    Exchange によってデータが送信され、応答がリストされます。この例では、成功を示す HTTP 200 OK の状況が返され、シミュレーションデータを使用して API から送信されたデータがリストされます。

## [](#関連情報)関連情報

- [REST API バージョンの変更](https://docs.mulesoft.com/jp/exchange/to-change-raml-version)​。
- [API コールのシミュレーション](https://docs.mulesoft.com/design-center/design-mocking-service)​。