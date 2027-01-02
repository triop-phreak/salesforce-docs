---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 22ad89318c14826c2bb34db043441ac03e4f51c3f624102328fb0d972337a4a5
title: 標準出力ログの表示
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.8/flex-local-view-logs.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.8/flex-local-view-logs
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9422b72aa3caae099d1ddbde947f0e5689f4b42857b3c0a417a3c6cd4d7c79ec
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.8"
latest: false
---
# 標準出力ログの表示

Flex Gateway ではレプリカごとに標準出力ログが維持されます。外部サービスがいつ実行されているかや、API 要求が Flex Gateway にいつ到着しているかなどの確認で追加のログ出力が不要な場合は標準出力ログを使用してすばやくログを確認します。

標準出力ログを表示するためにログ出力を設定する必要はありません。ただし、アクセスログを標準出力ログに表示するには、監視対象の API にメッセージログポリシーを適用する必要があります。メッセージログポリシーを適用するには、​[「アクセスログの設定」](https://docs.mulesoft.com/jp/gateway/1.8/flex-local-third-party-logs-config#configure-access-logs)​を参照してください。

追加の Fluent Bit を設定して、カスタムログ出力を有効にしてログレベル情報をカスタマイズすることもできます。追加のログを設定するには、[ローカルモードでの Flex Gateway の外部ログの設定](https://docs.mulesoft.com/jp/gateway/1.8/flex-local-third-party-logs-config)を参照してください。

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