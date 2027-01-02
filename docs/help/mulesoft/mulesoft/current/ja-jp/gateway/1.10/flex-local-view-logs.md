---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: aeb43476e86dc3e6f1d47190634f48e567a80b672900f2ae7d0eef848ab41f4d
title: 標準出力ログの表示
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-local-view-logs.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-local-view-logs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 66227b5bb45779e9ecba250decd51475741c5a78905576dfcad512472aa092b7
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# 標準出力ログの表示

Flex Gateway ではレプリカごとに標準出力ログが維持されます。外部サービスがいつ実行されているかや、API 要求が Flex Gateway にいつ到着しているかなどの確認で追加のログ出力が不要な場合は標準出力ログを使用してすばやくログを確認します。

標準出力ログを表示するためにログ出力を設定する必要はありません。ただし、アクセスログを標準出力ログに表示するには、監視対象の API にメッセージログポリシーを適用する必要があります。メッセージログポリシーを適用するには、​[「アクセスログの設定」](https://docs.mulesoft.com/jp/gateway/1.10/flex-local-third-party-logs-config#configure-access-logs)​を参照してください。

追加の Fluent Bit を設定して、カスタムログ出力を有効にしてログレベル情報をカスタマイズすることもできます。追加のログを設定するには、[ローカルモードでの Flex Gateway の外部ログの設定](https://docs.mulesoft.com/jp/gateway/1.10/flex-local-third-party-logs-config)を参照してください。

追加のログ出力を表示するには、そのログ出力を表示するための適切な方法を見つけます。次のコマンドでは、標準出力ログのみが表示されます。

## [](#ログの表示)ログの表示

レプリカの標準出力ログを表示するには、次のいずれかのコマンドを実行します。

Linux:

```ssh
journalctl -u flex-gateway*
```

Docker:

```ssh
docker logs -f <container-id>
```

Kubernetes:

```ssh
kubectl logs -f <pod-name>
```

## [](#関連情報)関連情報

- [Fluent Bit のドキュメント](https://docs.fluentbit.io/manual)