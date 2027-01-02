---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: daf0dc5a36c18b3bc661ce8db23cc155ce16b5dba05524c578a1105dc80b20ff
title: デバッグログを使用したトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.8/flex-troubleshoot-debug-logs.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.8/flex-troubleshoot-debug-logs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9961821cfb62e9f707f39589c8d76b3809a66b214a23a575478c977b3ffbdf51
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.8"
latest: false
---
# デバッグログを使用したトラブルシューティング

Flex Gateway のトラブルシューティングを行う場合、ランタイムログレベルを ​`debug`​ に設定して、より詳細なランタイムログを取得します。

このページでは、デバッグランタイムログの設定方法について説明します。デバッグアクセスログを設定するには、​[メッセージログポリシー](https://docs.mulesoft.com/jp/gateway/1.8/policies-included-message-logging)​の ​`level`​ パラメーターを ​`DEBUG`​ に設定します。

## [](#デバッグログの設定の例)デバッグログの設定の例

接続モードとローカルモードの両方で、次の YAML 設定ファイルを使用してデバッグランタイムログを設定します。

```yaml
apiVersion: gateway.mulesoft.com/v1alpha1
kind: Configuration
metadata:
  name: logging-config
spec:
  logging:
    runtimeLogs:
      logLevel: debug
```

デバッグランタイムログを設定するには、次のチュートリアルで設定の詳細が要求された場合に前述の YAML 設定ファイルを使用します。

- [接続モードでの外部ログの設定](https://docs.mulesoft.com/jp/gateway/1.8/flex-conn-third-party-logs-config)
- [ローカルモードでの外部ログの設定](https://docs.mulesoft.com/jp/gateway/1.8/flex-local-third-party-logs-config)

ログ設定ファイルをすでに設定している場合は、現在のファイルの ​`logging.runtimeLogs.logLevel`​ を ​`debug`​ に設定して、デバッグランタイムログを有効にします。これは、ログ出力の場所やアクセスログに影響しません。

## [](#関連情報)関連情報

- [Runtime Manager でのランタイムログの表示](https://docs.mulesoft.com/jp/gateway/1.8/flex-view-logs-in-runtime-manager)
- [標準出力ログの表示](https://docs.mulesoft.com/jp/gateway/1.8/flex-local-view-logs)