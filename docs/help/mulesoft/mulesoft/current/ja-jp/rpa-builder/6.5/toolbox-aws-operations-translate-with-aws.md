---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6adc27753f80ded955cc5e64831e3e68ab49ce83b724568a1ce6defbb6edfd4a
title: Translate With AWS
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-aws-operations-translate-with-aws.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-aws-operations-translate-with-aws
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4de26c218c88d29ca885c06b20ae9e4964a4f2a39a95633ddf731c14a93c45d3
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Translate With AWS

Translate With AWS アクションステップでは、Amazon Translate サービスを使用して、指定されたテキストを翻訳できます。

Amazon Translate サービスでサポートされている言語のリストについては、 [「サポートされている言語」](https://docs.aws.amazon.com/translate/latest/dg/what-is-languages.html)​ を参照してください。

## [](#インバウンド変数)インバウンド変数

- **Text (テキスト)**
- **AWS Credentials (AWS ログイン情報)**
    
    ウィザードで ​**\[Use custom setting (カスタム設定を使用)\]**​ がアクティブ化されている場合は次のようになります。
    
    - **Client Id (クライアント ID)**
    - **Client Secret (クライアントシークレット)**
    - **Session Token (セッショントークン)**
    - **Use Session Token (セッショントークンを使用)**
    - **Region Endpoint (リージョンエンドポイント)**
- **Json Path (JSON パス)**

## [](#アウトバウンド変数)アウトバウンド変数

- **Raw Text (未加工テキスト)**
    
    ドキュメントの抽出された未加工テキスト。
- **Normalized Json (正規化された JSON)**
    
    正規化された結果および定義された JSON パスに基づいて解析された結果。
- **Raw Json (未加工 JSON)**
    
    完全な AWS 応答。
- **Detected Language (検出された言語)**
    
    ドキュメントのテキストの検出された言語。

## [](#ウィザード)ウィザード

![50%](/mulesoft/current/ja-jp/rpa-builder/6.5/_images/translate-with-aws-wizard.png)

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
    
    翻訳するテキスト。
- **Language (言語)**
    
    翻訳する翻訳元テキストの言語。​**\[Auto-Detect source language (翻訳元言語を自動検出)\]**​ が選択されている場合は無効になります。
- **Target Language (翻訳先言語)**
    
    翻訳元テキストの翻訳の翻訳先言語。

## [](#関連情報)関連情報

- [Credentials for AWS](https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-aws-operations-credentials-for-aws)
- [Amazon Translate](https://docs.aws.amazon.com/translate/latest/dg/what-is.html)
- [JSONPath 式のビルド](https://docs.mulesoft.com/jp/rpa-builder/6.5/building-jsonpath-expressions)