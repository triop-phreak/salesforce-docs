---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 48114d97f91f957fc13a8399151e6764bcceae879f827533ee2a4dd648761f66
title: Compression Module のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/compression-module/latest/compression-module-troubleshooting.md
canonical_url: https://docs.mulesoft.com/jp/compression-module/latest/compression-module-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 782fb06f55d55c7339eb20cc92200c390fb54fbcb3640d98b55cbac0de04ac69
description: MuleSoft Documentation Site
products:
  - Compression Module
release: "2.2"
latest: true
---
# Compression Module のトラブルシューティング

Compression Module のトラブルシューティングを行うには、冗長ログを有効化する方法と一般的なスローメッセージを解釈する方法をよく理解しておきます。

## [](#冗長ログの有効化)冗長ログの有効化

アプリケーションと Compression Module のやりとりが失敗する理由の理解を深めるには、モジュールの冗長ログを一時的に有効にします。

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
    				<AsyncLogger name="org.mule.extension.compression" level="DEBUG"/>
    				<AsyncLogger name="org.apache.commons.compress" level="DEBUG"/>
    				...
    			</Loggers>
    ```
6. アプリケーションの変更を保存します。
7. **Package Explorer**​ でプロジェクト名をクリックし、​**\[Run (実行)\]**​ > ​**\[Run As (別のユーザーとして実行)\]**​ > ​**\[Mule Application (Mule アプリケーション)\]**​ をクリックします。

## [](#一般的なスローを理解する)一般的なスローを理解する

ここでは、一般的なスローメッセージとその解決方法を示します。

- COMPRESSION:COULD\_NOT\_COMPRESS

コンテンツの圧縮を試行中にエラーが発生しました。

- COMPRESSION:COULD\_NOT\_DECOMPRESS

コンテンツの圧縮解除を試行中にエラーが発生しました。

- COMPRESSION:INVALID\_ARCHIVE

圧縮解除しているコンテンツは無効なアーカイブです。

- COMPRESSION:TOO\_MANY\_ENTRIES

複数のエントリを含むアーカイブを ​**Decompress**​ 操作に渡す場合、モジュールで 1 つのエントリのみを選択することはできません。

## [](#関連情報)関連情報

- [Compression Module リファレンス](https://docs.mulesoft.com/jp/compression-module/latest/compression-documentation)
- [MuleSoft ヘルプセンター](https://help.mulesoft.com)
- [Known Issues](https://help.salesforce.com/s/issues)