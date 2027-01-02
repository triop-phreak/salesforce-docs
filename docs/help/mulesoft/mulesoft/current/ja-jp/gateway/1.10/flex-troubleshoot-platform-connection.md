---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 78ec127803d666e6e737e3b9b2c231d9c5a7fdf43de3608e4733c4987074034b
title: プラットフォーム接続のトラブルシューティング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/flex-troubleshoot-platform-connection.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/flex-troubleshoot-platform-connection
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 91c9b9d2f7aa0fcfae7b13e3fdd7f4369e6973ea89b986984524f8dfefbc47ca
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# プラットフォーム接続のトラブルシューティング

Flex Gateway の設定時に、Flex レプリカの ​`registration.yaml`​ が存在しない場合や、レプリカで Anypoint Platform への接続が失われる場合があります。

登録ファイルが存在するかどうか、Flex Gateway がプラットフォーム接続を行うことができるかどうかをトラブルシューティングするには、次のコマンドを使用します。

```ssh
flexctl check connections
```

`flexctl check connections`​ コマンドは、最初に ​`registration.yaml`​ ファイルが存在することを確認します。次に、レプリカが登録ファイルで定義された URL に接続できるかどうかをチェックします。​`flexctl check connections`​ コマンドは成功すると、次の ​`info`​ メッセージを返します。

$ flexctl check connections
\[flexctl\]\[info\] Connection to platform endpoints successful.

## [](#登録ファイルが見つからない)登録ファイルが見つからない

`registration.yaml`​ ファイルが見つからない場合、Flex Gateway によって次のエラーメッセージが返されます。

$ flexctl check connections
Error: no registration config

存在しない登録ファイルをトラブルシューティングするには、Flex レプリカ設定フォルダーをチェックしてください。Flex Gateway の登録についての詳細は、関連するモードの次のセクションを参照してください。

- [接続モードでの Flex Gateway の登録と実行](https://docs.mulesoft.com/jp/gateway/1.10/flex-conn-reg-run)
- [ローカルモードでの Flex Gateway の登録と実行](https://docs.mulesoft.com/jp/gateway/1.10/flex-local-reg-run)

## [](#接続失敗)接続失敗

Flex Gateway で接続の問題が発生する原因としては、ゲートウェイの環境のエラーやネットワークの問題など、いくつかの原因が考えられます。エラーのトラブルシューティング方法は、返されるエラーに応じて異なります。

Flex Gateway が特定の URL に接続できない場合は、到達できなかった URL と接続試行から返されたエラーメッセージが含まれるエラーメッセージが返されます。次のエラーメッセージは、インターネット接続がないために返されるエラーの例です。

$ flexctl check connections
Error: failed connecting to https://anypoint.mulesoft.com/: dial tcp 52.22.227.22:443: connect: network is unreachable

## [](#関連情報)関連情報

- [登録の問題のトラブルシューティング](https://docs.mulesoft.com/jp/gateway/1.10/flex-troubleshoot-reg)
- [要求接続のトラブルシューティング](https://docs.mulesoft.com/jp/gateway/1.10/flex-troubleshoot-requests)