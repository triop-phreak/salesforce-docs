---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 728c0f8a838ff53e3a7de14f348d390b77ee0c1993f300604abfa57e02eac741
title: OAuth Module のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/oauth-module/latest/oauth-module-troubleshooting.md
canonical_url: https://docs.mulesoft.com/jp/oauth-module/latest/oauth-module-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ffdad579c61eb2b68951f79c84b419d76572fa21f8c69a4874e441e63c58632e
description: MuleSoft Documentation Site
products:
  - OAuth Module
release: "1.1"
latest: true
---
# OAuth Module のトラブルシューティング

OAuth Module のトラブルシューティングを行うには、冗長ログの有効化と、一般的なスローメッセージの解釈に関する情報を理解しておきます。

## [](#冗長ログの有効化)冗長ログの有効化

アプリケーションと OAuth Module のやりとりが失敗する理由の理解を深めるには、モジュールの冗長ログを一時的に有効にします。

Mule アプリケーションのパフォーマンスに影響するため、トラブルシューティングが完了したら、必ず拡張された冗長性を無効にしてください。

設定ファイルで冗長ログを有効にする手順は、次のとおりです。

1. Anypoint Studio にアクセスし、​**\[Package Explorer\]**​ ビューに移動します。
2. アプリケーションのプロジェクト名を開きます。
3. `src/main/resources`​ フォルダーを開きます。
4. フォルダー内の ​`log4j2.xml`​ ファイルを開きます。
5. `<Loggers>`​ タグ内に ​`<AsyncLogger>`​ タグを追加します。
    
    ```xml
    			<Loggers>
    				...
    				<AsyncLogger name="org.mule.extension.oauth2" level="DEBUG"/>
    				...
    			</Loggers>
    ```
6. アプリケーションの変更を保存します。
7. **Package Explorer**​ でプロジェクト名をクリックし、​**\[Run (実行)\]**​ > ​**\[Run As (別のユーザーとして実行)\]**​ > ​**\[Mule Application (Mule アプリケーション)\]**​ をクリックします。

## [](#一般的なスローを理解する)一般的なスローを理解する

ここでは、スローされる一般的なメッセージとその解釈方法を示します。

- HTTP:SECURITY
    
    Occurs when there is an error related to an HTTP request. (HTTP 要求に関連するエラーがある場合に発生します。)

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [Known Issues](https://help.salesforce.com/s/issues)