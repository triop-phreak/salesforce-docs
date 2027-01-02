---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 09fe672eec794b179967666107dfdcd6e0ac1d1a0cbf8b95c07e7a889d518da3
title: VM Connector のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/vm-connector/latest/vm-connector-troubleshooting.md
canonical_url: https://docs.mulesoft.com/jp/vm-connector/latest/vm-connector-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4cc8b0254d941407b4df32f4de7f45abaa9386ae0c17f227e5b319329380e24b
description: MuleSoft Documentation Site
products:
  - VM Connector
release: "2.0"
latest: true
---
# VM Connector のトラブルシューティング

仮想マシン用 Anypoint Connector (VM Connector) のトラブルシューティングを行うには、冗長ログの有効化と、スローされる一般的なメッセージの解釈に関する情報を理解しておきます。

## [](#冗長ログの有効化)冗長ログの有効化

アプリケーションと VM Connector のやりとりが失敗する理由の理解を深めるには、VM Connector の冗長ログを一時的に有効にします。  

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
    				<AsyncLogger name="org.mule.extensions.vm" level="DEBUG"/>
    				...
    			</Loggers>
    ```
6. アプリケーションの変更を保存します。
7. **Package Explorer**​ でプロジェクト名をクリックし、​**\[Run (実行)\]**​ > ​**\[Run As (別のユーザーとして実行)\]**​ > ​**\[Mule Application (Mule アプリケーション)\]**​ をクリックします。

## [](#一般的なスローを理解する)一般的なスローを理解する

ここでは、一般的なスローメッセージとその解決方法を示します。

- VM:EMPTY\_QUEUE
    
    The referenced queue is empty. (参照されるキューが空です。)
- VM:RETRY\_EXHAUSTED
    
    操作の最大再試行回数に達しました。
- VM:CONNECTIVITY
    
    接続が有効ではなくなりました。アプリケーションの設定で定義されている場合、再接続ポリシーを適用してください。
- VM:QUEUE\_TIMEOUT
    
    Timeout exceeded waiting for response on a queue. (キューの応答を待機している間にタイムアウトを超えました。)
- VM:PUBLISH\_CONSUMER\_FLOW\_ERROR
    
    The ​\*Publish consume\*​ operation failed to process the published message. (Publish consume 操作でパブリッシュされたメッセージを処理できませんでした。)

## [](#関連情報)関連情報

- [VM Connector リファレンス](https://docs.mulesoft.com/jp/vm-connector/latest/vm-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [Known Issues](https://help.salesforce.com/s/issues)