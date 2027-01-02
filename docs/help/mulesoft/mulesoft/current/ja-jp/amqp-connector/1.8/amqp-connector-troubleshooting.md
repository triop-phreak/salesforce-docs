---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c3fa8b134c52e89a1201175cf5ef87d7c2d15f54aa0a9cf31e64a0df519aa89c
title: AMQP Connector のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/amqp-connector/1.8/amqp-connector-troubleshooting.md
canonical_url: https://docs.mulesoft.com/jp/amqp-connector/1.8/amqp-connector-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 489159a234d6b15e31d5a7157c2bac96aad79ab41c337d4bb123391b1a111273
description: MuleSoft Documentation Site
products:
  - AMQP Connector
release: "1.8"
latest: true
---
# AMQP Connector のトラブルシューティング

AMQP 用 Anypoint Connector (AMQP Connector) のトラブルシューティングを行うには、冗長ログの有効化と、スローされる一般的なメッセージの解釈に関する情報を理解しておきます。

## [](#冗長ログの有効化)冗長ログの有効化

アプリケーションと AMQP Connector のやりとりが失敗する理由の理解を深めるには、AMQP Connector の冗長ログを一時的に有効にします。  

Mule アプリケーションのパフォーマンスに影響するため、トラブルシューティングが完了したら、必ず拡張された冗長性を無効にしてください。

設定ファイルで冗長ログを有効にする手順は、次のとおりです。

1. Anypoint Studio にアクセスし、​**\[Package Explorer\]**​ ビューに移動します。
2. アプリケーションのプロジェクトを開きます。
3. `src/main/resources`​ パスフォルダーを開きます。
4. フォルダー内の ​`log4j2.xml`​ ファイルを開きます。
5. `<Loggers>`​ タグ内に ​`<AsyncLogger>`​ タグを追加します。
    
    ```xml
    			<Loggers>
    				...
    				<AsyncLogger name="com.mule.extensions.amqp" level="DEBUG"/>
    				...
    			</Loggers>
    ```
6. アプリケーションの変更を保存します。
7. **Package Explorer**​ でプロジェクト名をクリックし、​**\[Run (実行)\]**​ > ​**\[Run As (別のユーザーとして実行)\]**​ > ​**\[Mule Application (Mule アプリケーション)\]**​ をクリックします。

## [](#一般的なスローを理解する)一般的なスローを理解する

ここでは、一般的なスローメッセージとその解決方法を示します。

- AMQP:CONNECTIVITY
    
    接続が有効ではなくなりました。破棄されますが、アプリケーションの設定で定義されている場合、再接続ポリシーを適用できます。
- AMQP:CONSUMING
    
    メッセージのコンシューム中にエラーが発生し、エラーを識別できませんでした。
- AMQP:CREATION\_NOT\_ALLOWED
    
    キューまたはエクスチェンジが存在せず、disableCreationOfFallbackQueues または disableCreationOfFallbackExchanges パラメーターが設定されています。
- AMQP:QUEUE\_NOT\_FOUND
    
    定義されたキューが存在せず、fallbackQueueDefinition が指定されていません。
- AMQP:RETRY\_EXHAUSTED
    
    操作の最大再試行回数に達しました。
- AMQP:TIMEOUT
    
    要求された操作のタイムアウトを超えました。
- AMQP:ILLEGAL\_BODY
    
    メッセージ本文が無効です。たとえば、本文が null です。
- AMQP:UNROUTABLE\_MESSAGE
    
    メッセージをすぐに配信できなかったか、ブローカーのエクスチェンジ設定に応じてエクスチェンジにバインドされたキューが存在しないため、メッセージを転送できませんでした。
- AMQP:PUBLISHING
    
    メッセージのパブリッシュ中にエラーが発生し、エラーを識別できませんでした。
- AMQP:PUBLISHING\_CONSUMING
    
    識別できなかった、パブリッシュ-コンシュームに関する汎用エラー。
- AMQP:EXCHANGE\_NOT\_FOUND
    
    定義されたエクスチェンジが存在せず、fallbackExchangeDefinition が存在しません。
- AMQP:EXCHANGE\_DECLARATION
    
    エクスチェンジの宣言中に例外が発生しました。
- AMQP:BLOCKED\_BROKER
    
    リソースがなくなりブローカーがブロックされたため、メッセージの送信中にエラーが発生しました。
- AMQP:ACKNOWLEDGING
    
    識別できなかった、肯定応答に関する汎用エラー。
- AMQP:DELIVER\_TAG\_NOT\_FOUND
    
    肯定応答のための配信タグをブローカーで見つけることができませんでした。
- AMQP:REJECTING
    
    識別できなかった、拒否に関する汎用エラー。
- AMQP:REQUEUE
    
    キューへの再登録プロセスに関する汎用エラー。
- AMQP:NO\_CHANNEL\_AVAILABLE
    
    チャネルを使用できない場合の汎用エラー。

## [](#関連情報)関連情報

- [AMQP Connector リファレンス](https://docs.mulesoft.com/jp/amqp-connector/1.8/amqp-documentation)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [Known Issues](https://help.salesforce.com/s/issues)