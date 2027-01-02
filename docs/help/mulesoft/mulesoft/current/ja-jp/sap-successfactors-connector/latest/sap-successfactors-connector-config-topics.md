---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 26267ac7278958de2804c041a79ec9f2bb23350ec3bd808e5c4622f64ccbbfb2
title: SAP SuccessFactors 5.0 - 追加設定情報
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/sap-successfactors-connector/latest/sap-successfactors-connector-config-topics.md
canonical_url: https://docs.mulesoft.com/jp/sap-successfactors-connector/latest/sap-successfactors-connector-config-topics
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 467fc80bc8c57d337fa7530b9d6d6c9fe455b4a2428836f184344b652720a7e4
description: MuleSoft Documentation Site
products:
  - SAP SuccessFactors Connector
release: "5.0"
latest: true
---
# SAP SuccessFactors 5.0 - 追加設定情報

検索条件としてクエリを使用するなど、SAP SuccessFactors 用 Anypoint Connector (SuccessFactors Connector) の追加設定を実行します。

## [](#検索条件としてクエリを使用する)検索条件としてクエリを使用する

指定された種別のエンティティに対してクエリを実行するように ​**Query**​ 操作を設定する手順は、次のとおりです。

1. キャンバスで ​**\[Query\]**​ 操作を選択します。
2. **\[General (一般)\]**​ プロパティタブの ​**\[Filter (検索条件)\]**​ ドロップダウンから ​**\[Query value (クエリ値)\]**​ を選択します。
3. **\[Value (値)\]**​ 項目で、 [「ODATA URI Conventions (ODATA URI 変換)」](https://www.odata.org/documentation/odata-version-2-0/uri-conventions/)​サイトの項目 4.5 で説明されている形式を使用して検索条件オプションを入力します。
4. リストから ​**\[Entity set name (エンティティセット名)\]**​ を選択します。

いくつかのクエリ例を以下に示します。

- `startswith(username, 'Mule') eq true`
- `startswith(username, 'JA') eq true or endswith(username, 'n3') eq true`
- `username eq 'Mike'`

**\[Query value (クエリ値)\]**​ は ​**\[Filter (検索条件)\]**​ 項目でのみ使用されます。実際のクエリはコネクタによってビルドされます。

## [](#generate-keystore)キーストアファイルの生成

SAP SuccessFactors Connector 5.0 以降では、​**「X.509 証明書からの非公開キー。」**​が OAuth SAML ベアラーアサーション認証から削除されています。既存の公開-非公開証明書をキーストアファイルに移行できます。次の手順は、Java keystore (JKS) ファイルの生成方法を示しています。

1. Mule ワークスペースに移動し、コマンドプロンプト (Windows) またはターミナル (Mac) を開きます。
2. 次のコマンドを入力します。
    
    ```none
    keytool -genkeypair -alias successfactors-cert -keyalg RSA -keystore successfactors-cert.jks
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
    keytool -exportcert -alias successfactors-cert -file successfactors-cert.crt -keystore successfactors-cert.jks
    ```
    
    システムが、キーストアからワークスペースに公開キーをエクスポートします。これは、SuccessFactors インスタンスに入力する公開キーです。
5. ワークスペースにキーストア (​`successfactors-cert.jks`​) と公開キー (​`successfactors-cert.crt`​) の両方のファイルがあることを確認します。

## [](#次のステップ)次のステップ

コネクタの設定が完了したら、​[例](https://docs.mulesoft.com/jp/sap-successfactors-connector/latest/sap-successfactors-connector-examples)​を試すことができます。

## [](#関連情報)関連情報

- [Anypoint Connector の概要](https://docs.mulesoft.com/connectors/introduction/introduction-to-anypoint-connectors)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)