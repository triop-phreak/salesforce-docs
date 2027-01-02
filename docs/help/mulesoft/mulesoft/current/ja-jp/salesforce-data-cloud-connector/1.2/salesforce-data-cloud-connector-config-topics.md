---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 72aae6b72d15b191e4a92554c6e92c3b8d6323a7c4618a4aab188f3ef0822ea7
title: Salesforce Data Cloud 1.2 - 追加設定情報
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/salesforce-data-cloud-connector/1.2/salesforce-data-cloud-connector-config-topics.md
canonical_url: https://docs.mulesoft.com/jp/salesforce-data-cloud-connector/1.2/salesforce-data-cloud-connector-config-topics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: eeed95911e287ecfe317ca39f05e0daf708ce39a1d47beff92356205077e7dd1
description: MuleSoft Documentation Site
products:
  - Salesforce Data Cloud Connector
release: "1.2"
latest: false
---
# Salesforce Data Cloud 1.2 - 追加設定情報

OAuth 2.0 キーストアファイルを生成するように Salesforce Data Cloud 用 Anypoint Connector (Salesforce Data Cloud Connector) を設定します。

## [](#generate-keystore)キーストアファイルの生成

Salesforce Data Cloud Connector は、Bouncy Castle 暗号ライブラリを使用して、キーストアから証明書を読み込み、認証要求のペイロードに署名します。

Bouncy Castle ライブラリには、BKS-V1 キーストアファイル種別に関連する [脆弱性 (CVE-2018-5382)](https://nvd.nist.gov/vuln/detail/CVE-2018-5382)​ があるため、 [Bouncy Castle で提案されるソリューション](https://www.kb.cert.org/vuls/id/306792)​に記載されているように BKS-V1 キーストアファイルは使用しないでください。デフォルトでは、Salesforce Data Cloud Connector は JKS または PKCS12 キーストアを使用します。

JKS キーストアファイルを生成する手順は、次のとおりです。

1. Mule ワークスペースに移動し、オペレーティングシステムに合わせてターミナルまたはシェルアプリケーションを開きます。
2. 次のコマンドを入力します。
    
    ```none
    keytool -genkeypair -alias salesforce-cert -keyalg RSA -keystore salesforce-cert.jks
    ```
3. 次の情報を入力します。
    
    - キーストアのパスワード
    - 自身の姓名
    - 自身の組織単位
    - 都道府県と 2 文字の国コード
        
        システムが、ワークスペースに非公開キーと公開キーのペアが含まれる Java キーストアファイル (JKS 形式) を生成します。
4. コネクタ設定でキーストアのファイルパスを指定します。
    
    次のコマンドを入力します。
    
    ```none
    keytool -exportcert -alias salesforce-cert -file salesforce-cert.crt -keystore salesforce-cert.jks
    ```
    
    システムが、キーストアからワークスペースに公開鍵をエクスポートします。これは、Salesforce インスタンスに入力する公開キーです。
5. ワークスペースにキーストア (​`salesforce-cert.jks`​) と公開キー (​`salesforce-cert.crt`​) の両方のファイルがあることを確認します。

## [](#次のステップ)次のステップ

コネクタの設定が完了したら、​[例](https://docs.mulesoft.com/jp/salesforce-data-cloud-connector/1.2/salesforce-data-cloud-connector-examples)​を試すことができます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)