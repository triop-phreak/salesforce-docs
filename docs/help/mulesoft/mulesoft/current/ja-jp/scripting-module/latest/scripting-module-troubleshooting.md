---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c96ca21bec6fb6fc6f6e682f1e54642dcb57859936a5ed63cb25297de907fd2b
title: Scripting Module のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/scripting-module/latest/scripting-module-troubleshooting.md
canonical_url: https://docs.mulesoft.com/jp/scripting-module/latest/scripting-module-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d28e60cd2837f280052615c443d79c5869468db687cb554f90dc8263ca98ba81
description: MuleSoft Documentation Site
products:
  - Scripting Module
release: "2.1"
latest: true
---
# Scripting Module のトラブルシューティング

Scripting Module のトラブルシューティングを行うには、冗長ログの有効化と、スローされる一般的なメッセージの解釈に関する情報を理解しておきます。

## [](#冗長ログの有効化)冗長ログの有効化

アプリケーションと Scripting Module のやりとりが失敗する理由の理解を深めるには、モジュールの冗長ログを一時的に有効にします。  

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
    				<AsyncLogger name="org.mule.plugin.scripting" level="DEBUG"/>
    				...
    			</Loggers>
    ```
6. アプリケーションの変更を保存します。
7. **Package Explorer**​ でプロジェクト名をクリックし、​**\[Run (実行)\]**​ > ​**\[Run As (別のユーザーとして実行)\]**​ > ​**\[Mule Application (Mule アプリケーション)\]**​ をクリックします。

## [](#スクリプティングエンジンの外部ライブラリのトラブルシューティング)スクリプティングエンジンの外部ライブラリのトラブルシューティング

Scripting Module バージョン 2.0.1 を 2.0.2 にアップグレードするときにスクリプティング言語エンジンの外部ライブを指定していなかった場合、実行時に ​`SCRIPTING:UNKNOWN_ENGINE`​ スローメッセージが表示されることがあります。そのようなスローメッセージが表示されないようにするには、​`jsr-223`​ 準拠スクリプティング言語エンジンを指定する必要があります。  

スクリプティング言語エンジンの設定方法については、​[「Execute 操作をフローに追加する」](https://docs.mulesoft.com/jp/scripting-module/latest/scripting-module-studio#add-connector-operation)​を参照してください。

## [](#一般的なスローを理解する)一般的なスローを理解する

ここでは、一般的なスローメッセージとその解決方法を示します。

- SCRIPTING:COMPILATION
    
    The content of the property code had problems in the compilation stage. (コンパイルフェーズでプロパティコードのコンテンツに問題が発生しました。)Check that your code is valid and export the classes used with the Scripting module. (コードが有効であることを確認し、Scripting Module で使用されたクラスをエクスポートしてください。)
- SCRIPTING:UNKNOWN\_ENGINE
    
    The engine name provided in the engine parameter is unknown. (エンジンパラメーターで不明なエンジン名が指定されました。)
- SCRIPTING:EXECUTION
    
    An exception occurred during the execution stage. (実行フェーズで例外が発生しました。)Set the log level in DEBUG mode and find more information in the log file. (DEBUG モードでログレベルを設定し、ログファイルで詳細を検索してください。)

## [](#関連情報)関連情報

- [Scripting Module リファレンス](https://docs.mulesoft.com/jp/scripting-module/latest/scripting-reference)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [Known Issues](https://help.salesforce.com/s/issues)