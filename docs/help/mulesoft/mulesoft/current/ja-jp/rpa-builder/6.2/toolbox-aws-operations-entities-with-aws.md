---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 574663dd359b99164b532aeac5b17721dae7a3f33219bd970b8839a37d80c901
title: Entities With AWS
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.2/toolbox-aws-operations-entities-with-aws.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.2/toolbox-aws-operations-entities-with-aws
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5acb2194457d5a9258ce943793185c8a2137881e03f2cdac265db911a3d487f9
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.2"
latest: false
---
# Entities With AWS

Entities With AWS アクションステップでは、Amazon Comprehend を使用して、名前付きエンティティのテキストを調べて、そのテキストに関する情報を返すことができます。

## [](#始める前に)始める前に

このアクションステップを使用する前に、関連付けられた AWS サービスで使用予定の言語がサポートされることを確認してください。

サポートされている言語のリストは、 [「Amazon Comprehend でサポートされる言語」](https://docs.aws.amazon.com/comprehend/latest/dg/supported-languages.html)​を参照してください。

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

![50%](/mulesoft/current/ja-jp/rpa-builder/6.2/_images/entities-with-aws-wizard.png)

- **Authentication Settings (認証設定)**
    
    認証に使用する AWS ログイン情報
    
    - **Pin credentials (ログイン情報を固定)**​ 既存の ​**Credentials for AWS**​ 設定を参照する場合、このオプションを使用します。
    - **Use custom settings (カスタム設定を使用)**​ このアクションステップの AWS ​**クライアント ID**​、​**クライアントシークレット**​、​**リージョンエンドポイント**​を指定する場合、このオプションを使用します。
    - **Session Token (セッショントークン)**
        
        **\[Use session token to authenticate (セッショントークンを使用して認証)\]**​ が選択されている場合に認証に使用するセッショントークン。
- **Response settings (応答設定)**
    
    - **JsonPath Expression (JsonPath 式)**
        
        応答オブジェクトのプロパティへの JSON パス。
- **Text (テキスト)**
    
    分析するテキスト。
- **Language (言語)**
    
    分析するソーステキストの言語。

## [](#関連情報)関連情報

- [Amazon Comprehend](https://docs.aws.amazon.com/comprehend/latest/dg/what-is.html)