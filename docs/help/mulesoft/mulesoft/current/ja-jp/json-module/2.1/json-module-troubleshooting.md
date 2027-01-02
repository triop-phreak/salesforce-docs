---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 3eb08fdd3fc44e9e4613ae03ab170a720cbcbf887f86257ee4a28fb6469e372b
title: JSON Module のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/json-module/2.1/json-module-troubleshooting.md
canonical_url: https://docs.mulesoft.com/jp/json-module/2.1/json-module-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d2540a32480523f9fe0578f748e8f458437509db09bbe740af91a3f8ead4c095
description: MuleSoft Documentation Site
products:
  - JSON Module
release: "2.1"
latest: false
---
# JSON Module のトラブルシューティング

JSON Module のトラブルシューティングを行うには、冗長ログの有効化と、スローされる一般的なメッセージの解釈に関する情報を理解しておきます。

## [](#冗長ログの有効化)冗長ログの有効化

アプリケーションと JSON Module のやりとりが失敗する理由の理解を深めるには、モジュールの冗長ログを一時的に有効にします。  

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
    	<AsyncLogger name="org.mule.module.json" level="DEBUG"/>
    	...
    </Loggers>
    ```
6. アプリケーションの変更を保存します。
7. **Package Explorer**​ でプロジェクト名をクリックし、​**\[Run (実行)\]**​ > ​**\[Run As (別のユーザーとして実行)\]**​ > ​**\[Mule Application (Mule アプリケーション)\]**​ をクリックします。

## [](#一般的なスローを理解する)一般的なスローを理解する

ここでは、一般的なスローメッセージとその解決方法を示します。

- JSON:INVALID\_INPUT\_JSON
    
    入力ドキュメントが有効な JSON ではありません。
- JSON:INVALID\_SCHEMA
    
    指定されたスキーマが無効です。
- JSON:SCHEMA\_NOT\_FOUND
    
    スキーマが見つかりませんでした。
- JSON:SCHEMA\_NOT\_HONOURED
    
    入力 JSON ドキュメントがそのスキーマに準拠していません。

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [JSON Module リファレンス](https://docs.mulesoft.com/jp/json-module/2.1/json-reference)