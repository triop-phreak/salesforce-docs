---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f31f8e9ab93afc535303fee942df1d930c68d9eda8ba71c9958e015aa86906dc
title: デバッグログを使用した自己管理ゲートウェイのトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-troubleshoot-debug-logs.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-troubleshoot-debug-logs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d4235f1be7202c468d6210694c5a995df336275d05adc4b18900c2099850aea1
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# デバッグログを使用した自己管理ゲートウェイのトラブルシューティング

Flex Gateway のトラブルシューティングを行う場合、ランタイムログレベルを ​`debug`​ に設定して、より詳細なランタイムログを取得します。

このページでは、デバッグランタイムログの設定方法について説明します。デバッグアクセスログを設定するには、​[メッセージログポリシー](https://docs.mulesoft.com/jp/gateway/1.10/policies-included-message-logging)​の ​`level`​ パラメーターを ​`DEBUG`​ に設定します。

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

- [接続モードでの外部ログの設定](https://docs.mulesoft.com/jp/gateway/1.10/flex-conn-third-party-logs-config)
- [ローカルモードでの外部ログの設定](https://docs.mulesoft.com/jp/gateway/1.10/flex-local-third-party-logs-config)

ログ設定ファイルをすでに設定している場合は、現在のファイルの ​`logging.runtimeLogs.logLevel`​ を ​`debug`​ に設定して、デバッグランタイムログを有効にします。これは、ログ出力の場所やアクセスログに影響しません。

## [](#関連情報)関連情報

ランタイムログ出力を表示するには、次を参照してください。

- [接続モードの Runtime Manager でのランタイムログの表示](https://docs.mulesoft.com/jp/gateway/1.10/flex-view-logs-in-runtime-manager)
- [標準出力ログの表示](https://docs.mulesoft.com/jp/gateway/1.10/flex-local-view-logs)