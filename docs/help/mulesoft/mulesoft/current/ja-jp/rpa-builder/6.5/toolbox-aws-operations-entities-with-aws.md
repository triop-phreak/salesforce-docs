---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b7143cc7a0df976a46ea2d85004dc452e59a9b054d7eeefa5da056dca595019d
title: Entities With AWS
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-aws-operations-entities-with-aws.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-aws-operations-entities-with-aws
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5f97329f86389508b1b95493903a1d468b38d4e66e3e6db7bfcd8d52ba36d12e
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Entities With AWS

Entities With AWS アクションステップでは、Amazon Comprehend を使用して、名前付きエンティティのテキストを調べて、そのテキストに関する情報を返すことができます。

## [](#インバウンド変数)インバウンド変数

- **Text (テキスト)**
    
    エンティティの分析/抽出元のテキスト。
- **Json Path (JSON パス)**
    
    正規化された JSON アウトバウンド結果を絞り込むための JSON パス式。
- **AWS Credentials (AWS ログイン情報)**
    
    ウィザードで ​**\[Use custom setting (カスタム設定を使用)\]**​ がアクティブ化されている場合は次のようになります。
    
    - **Client Id (クライアント ID)**
    - **Client Secret (クライアントシークレット)**
    - **Session Token (セッショントークン)**
    - **Use Session Token (セッショントークンを使用)**
    - **Region Endpoint (リージョンエンドポイント)**

## [](#アウトバウンド変数)アウトバウンド変数

- **Normalized Json (正規化された JSON)**
    
    正規化された結果および定義された JSON パスに基づいて解析された結果。
- **Raw Json (未加工 JSON)**
    
    完全な AWS 応答。

## [](#ウィザード)ウィザード

![50%](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/entities-with-aws-wizard.png)

- **Authentication Settings (認証設定)**
    
    認証に使用する AWS ログイン情報
    
    - **Pin credentials (ログイン情報を固定)**​
        
        既存の ​**Credentials for AWS**​ 設定を参照する場合、このオプションを使用します。
    - **Use custom settings (カスタム設定を使用)**​
        
        このアクションステップの AWS ​**クライアント ID**​、​**クライアントシークレット**​、​**リージョンエンドポイント**​、​**セッショントークン**​を手動で指定する場合、このオプションを使用します。
- **Response settings (応答設定)**
    
    - **JsonPath Expression (JsonPath 式)**
        
        応答オブジェクトのプロパティへの JSON パス。
- **Text (テキスト)**
    
    分析するテキスト。
- **Language (言語)**
    
    分析するソーステキストの言語。

## [](#関連情報)関連情報

- [Credentials for AWS](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-aws-operations-credentials-for-aws)
- [Amazon Comprehend](https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html)
- [JSONPath 式のビルド](https://docs.mulesoft.com/jp/rpa-builder/6.5/building-jsonpath-expressions)