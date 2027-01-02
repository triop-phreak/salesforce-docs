---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 5edd46dcf9d8d1c9bb0dab8ee80726985363de78d210f25a3cc28ed4c96335a4
title: Object Store Connector のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/object-store-connector/1.2/object-store-connector-troubleshooting.md
canonical_url: https://docs.mulesoft.com/jp/object-store-connector/1.2/object-store-connector-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: b04d66f5acccbab5f256299100e4bbac005f6a142d922a2cb9c8ea7bd51882aa
description: MuleSoft Documentation Site
products:
  - Object Store Connector
release: "1.2"
latest: true
---
# Object Store Connector のトラブルシューティング

オブジェクトストア用 Anypoint Connector (Object Store Connector) のトラブルシューティングを行うには、冗長ログの有効化と、スローされる一般的なメッセージの解釈に関する情報を理解しておきます。

## [](#冗長ログの有効化)冗長ログの有効化

アプリケーションと Object Store Connector のやりとりが失敗する理由の理解を深めるには、コネクタの冗長ログを一時的に有効にします。  

Mule アプリケーションのパフォーマンスに影響するため、トラブルシューティングが完了したら、必ず拡張された冗長性を無効にしてください。

設定ファイルで冗長ログを有効にする手順は、次のとおりです。

1. Anypoint Studio にアクセスし、​**\[Package Explorer\]**​ ビューに移動します。
2. アプリケーションのプロジェクト名を開きます。
3. `src/main/resources`​ パスフォルダーを開きます。
4. フォルダー内の ​`log4j2.xml`​ ファイルを開きます。
5. `<Loggers>`​ タグ内に ​`<AsyncLogger>`​ タグを追加します。
    
    ```xml
    <Loggers>
    	...
    	 <AsyncLogger name="org.mule.extension.objectstore" level="DEBUG"/>
    	...
    </Loggers>
    ```
6. アプリケーションの変更を保存します。
7. **Package Explorer**​ でプロジェクト名をクリックし、​**\[Run (実行)\]**​ > ​**\[Run As (別のユーザーとして実行)\]**​ > ​**\[Mule Application (Mule アプリケーション)\]**​ をクリックします。

## [](#一般的なスローを理解する)一般的なスローを理解する

ここでは、一般的なスローメッセージとその解決方法を示します。

- OS:KEY\_ALREADY\_EXISTS
    
    The Mule app tries to store an object, but the object store already has a value for that key. (Mule アプリケーションでオブジェクトを保存しようとしていますが、オブジェクトストアにはすでにそのキーの値があります。)
- OS:STORE\_NOT\_AVAILABLE
    
    Cannot access the object store at this time. (現在、オブジェクトストアにアクセスできません。)
- OS:INVALID\_KEY

The supplied key is invalid. (無効なキーが指定されました。)Keys cannot be null nor blank. (キーは null または空白にできません。)

- OS:KEY\_NOT\_FOUND

The object store must access a value, but the supplied key doesn’t exist in that store. (オブジェクトストアは値にアクセスする必要がありますが、指定されたキーがそのストアに存在しません。)

- OS:NULL\_VALUE

A null value was supplied to the object store. (null 値がオブジェクトストアに提供されました。)Null values are not supported. (Null 値はサポートされていません。)

## [](#関連情報)関連情報

- [Object Store Connector リファレンス](https://docs.mulesoft.com/jp/object-store-connector/1.2/object-store-connector-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [Known Issues](https://help.salesforce.com/s/issues)