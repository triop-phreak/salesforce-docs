---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7b1c8987cb94e9f7bd52d80cd7dd26360628324b63e28dcd59372386a5a0de64
title: Azure Event Hubs Connector のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/azure-event-hubs-connector/latest/azure-event-hubs-connector-troubleshooting.md
canonical_url: https://docs.mulesoft.com/jp/azure-event-hubs-connector/latest/azure-event-hubs-connector-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5e08b5ebd14d6002cac81fe1ee29de0fde130bbff00f951670e64accc85305b2
description: MuleSoft Documentation Site
products:
  - Azure Event Hubs Connector
release: "1.2"
latest: true
---
# Azure Event Hubs Connector のトラブルシューティング

Azure Event Hubs Connector のトラブルシューティングを行うには、冗長ログの有効化と、スローされる一般的なメッセージの解釈に関する情報を理解しておきます。

## [](#冗長ログの有効化)冗長ログの有効化

アプリケーションが失敗する理由の理解を深めるには、Azure Event Hubs Connector の冗長ログを一時的に有効にします。  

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
    				<AsyncLogger name ="com.azure.messaging.eventhubs.checkpointstore.blob" level= "DEBUG"/>
       <AsyncLogger name="com.azure.messaging.eventhubs" level="DEBUG"/>
       <AsyncLogger name="com.azure.core.amqp" level="DEBUG"/>
       <AsyncLogger name="com.azure.identity" level="DEBUG"/>
    				...
    			</Loggers>
    ```
6. アプリケーションの変更を保存します。
7. **Package Explorer**​ でプロジェクト名をクリックし、​**\[Run (実行)\]**​ > ​**\[Run As (別のユーザーとして実行)\]**​ > ​**\[Mule Application (Mule アプリケーション)\]**​ をクリックします。

## [](#一般的なスローを理解する)一般的なスローを理解する

スローされる一般的なメッセージのリストとその解釈方法を次に示します。

- AZURE-EVENTHUBS:AEH\_ERROR
    
    An error occurs in Azure Event Hubs. (Azure Event Hubs でエラーが発生しました。)
- AZURE-EVENTHUBS:AUTHENTICATION
    
    Unable to authenticate to the Azure Event Hubs server. (Azure Event Hubs サーバーを認証できません。)
- AZURE-EVENTHUBS:CONNECTIVITY
    
    The client became disconnected from the event hub while attempting to publish an event. (イベントのパブリッシュ中にクライアントがイベントハブから切断されました。)
- AZURE-EVENTHUBS:INVALID\_INPUT
    
    The user sent an invalid input. (ユーザーが無効な入力を送信しました。)
- AZURE-EVENTHUBS:RETRY\_EXHAUSTED
    
    The maximum number of retries for the operation is reached. (操作の最大再試行回数に達しました。)

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [Known Issues](https://help.salesforce.com/s/issues)