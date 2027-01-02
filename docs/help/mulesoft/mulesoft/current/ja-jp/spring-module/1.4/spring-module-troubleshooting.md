---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0ba5eaa7dadbe08cda7a3e5968c3c5d630133a42cf6f9619d04d143b78cb342e
title: Spring Module のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/spring-module/1.4/spring-module-troubleshooting.md
canonical_url: https://docs.mulesoft.com/jp/spring-module/1.4/spring-module-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5b95b669de8463cf8eede61a19b19674ec2c5837d2c95c17abb5ac3eca6401d1
description: MuleSoft Documentation Site
products:
  - Spring Module
release: "1.4"
latest: false
---
# Spring Module のトラブルシューティング

Spring Module のトラブルシューティングを行うには、冗長ログの有効化と、スローされる一般的なメッセージの解釈に関する情報を理解しておきます。

## [](#冗長ログの有効化)冗長ログの有効化

アプリケーションと Spring Module のやりとりが失敗する理由の理解を深めるには、モジュールの冗長ログを一時的に有効にします。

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
    				<AsyncLogger name="org.mule.extension.spring" level="DEBUG"/>
    				...
    			</Loggers>
    ```
6. アプリケーションの変更を保存します。
7. **Package Explorer**​ でプロジェクト名をクリックし、​**\[Run (実行)\]**​ > ​**\[Run As (別のユーザーとして実行)\]**​ > ​**\[Mule Application (Mule アプリケーション)\]**​ をクリックします。

## [](#一般的なスローを理解する)一般的なスローを理解する

ここでは、一般的なスローメッセージとその解決方法を示します。

- MULE:NOT\_PERMITTED
    
    Occurs when there is a security restriction enforced by a filter; for example, when using the authorization filter of the Spring module. (検索条件によってセキュリティ制限が適用された場合に発生します (Spring Module の認証検索条件を使用する場合など)。)
- MULE:SERVER\_SECURITY
    
    Occurs when there is a security error enforced by Mule runtime engine (Mule). (Mule Runtime Engine (Mule) によってセキュリティエラーが適用された場合に発生します。)

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [Known Issues](https://help.salesforce.com/s/issues)