---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: be55d77e91fc5d2739c79aca13b166acab3fb858692a9fd11f3838043a6a8b8a
title: API Console を使用した API 仕様のテスト
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/studio/7.x/test-specification-api-console.md
canonical_url: https://docs.mulesoft.com/jp/studio/7.x/test-specification-api-console
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 78e0af71119f3e3004411271b296ffe962fb75580e50d3dc16b7d8a6e7d36a13
description: MuleSoft Documentation Site
products:
  - Studio
release: 7.x
latest: false
---
# API Console を使用した API 仕様のテスト

Studio には、\[API Console\] ビューと、設計している API のモッキングサービスが用意されています。モッキングサービスを有効にしていると、\[API Console\] ビューによって HTTP 状況コードと API 仕様で定義したペイロードの例が返されます。

API コールのシミュレーションは、問題のトラブルシューティングや、想定されるユーザーを対象とした API のデモを API の実装前でも行えるようにしてくれる重要なデザインタスクです。新しいバージョンの API 仕様を Exchange にパブリッシュする前に、\[API Console\] ビューで API へのコールをシミュレーションできます。

Studio のモッキングサービスでは、API 仕様を有効にしている場合、その ​`baseUri`​ 項目は変更されません。

## [](#前提条件)前提条件

- API 仕様プロジェクトを作成している必要があります。
- API 仕様プロジェクトを Design Center と同期する必要があります。
- モッキングサービスを有効にする必要があります。  
    \[Package Explorer\] ビューで API 仕様プロジェクトを右クリックして、​**\[Manage API Specification (API 仕様の管理)\]**​ > ​**\[Turn on Mocking Service (モッキングサービスの有効化)\]**​ を選択します。
    
    ![turn on mocking service](/mulesoft/current/ja-jp/studio/7.x/_images/turn-on-mocking-service.png)

## [](#手順)手順

1. API デザインパースペクティブ内で \[API Console\] ビューを見つけます。  
    \[API Console\] ビューに次の内容が表示されます。
    
    - API 仕様の概要
    - 使用可能なすべてのエンドポイントとその使用可能な HTTP メソッド
    - API 仕様で定義されているすべての種別のリスト
2. **\[Endpoints (エンドポイント)\]**​ セクションに移動し、テストする HTTP メソッドをクリックして、​**\[Try It (試す)\]**​ をクリックして API へのコールをシミュレーションします。  
    展開した \[API Console\] ビューで、コンソールの右側にモッキングサービスが表示されます。 **\[Request URL (要求 URL)\]**​ に選択した API エンドポイントが入力されます。
    
    - **\[Request URL (要求 URL)\]**​ 項目に選択した API エンドポイントが入力されます。
    - 要求に特定のパラメーターを追加する必要がある場合は、​**\[Query Parameters (クエリパラメーター)\]**​ を使用します。
3. **\[Send (送信)\]**​ をクリックしてテスト要求を送信します。

## [](#関連情報)関連情報

- [Studio での API 仕様プロジェクトの作成](https://docs.mulesoft.com/jp/studio/7.x/create-api-specification-studio)​。