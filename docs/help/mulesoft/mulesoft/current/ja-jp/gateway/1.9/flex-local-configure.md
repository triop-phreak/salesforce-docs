---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 41a0e3915b4ced7900517fc0d6a7877ee1e67830adc43bd6aaffbe0e7dc93fd8
title: ローカルモードでの Flex Gateway の設定
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.9/flex-local-configure.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.9/flex-local-configure
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9cce0988ea64cd0b6ced7814ee10f8e091d894a461b821eda83064af569af453
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.9"
latest: false
---
# ローカルモードでの Flex Gateway の設定

- [レプリカの設定](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-rep-run)​ - Anypoint Flex Gateway では、Flex Gateway のインスタンスであるレプリカを作成できます。デフォルトでは、Flex Gateway は単一のレプリカとして実行します。複数のレプリカを実行することにより、スケーリング、ロードバランシング、高可用性を実現できます。
- [TLS コンテキストの設定](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-tls-config)​ - Flex Gateway では、インバウンド方向とアウトバウンド方向の両方で通常の TLS および mTLS をサポートするように TLS コンテキストを設定できます。
- [共有ストレージの設定](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-shared-storage-config)​ - Flex Gateway では、分散キャッシュおよびレート制限ポリシーの共有ストレージを設定できます。
- [転送プロキシの設定](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-forward-proxy)​ - Flex Gateway では、プロキシ接続経由で外部 HTTP 接続をルーティングするように転送プロキシを設定できます。
- [ライブネスチェックの設定](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-readiness-liveness)​ - Flex Gateway では、ライブネスチェックコマンドを実行して、ゲートウェイの健全性をテストできます。さらに、Kubernetes にデプロイされた Flex Gateway には、指定された回数のチェックが失敗した後にポッドを自動的に再起動するライブネスプローブが含まれています。
- [PROXY プロトコルの設定](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-proxy-protocol)​ - Flex Gateway では、マルチレイヤー接続を提供しているときにクライアント IP アドレスを保持するための PROXY プロトコルがサポートされています。

宣言型設定ファイルを介した Flex Gateway の設定についての詳細は、[宣言型設定リファレンスガイド](https://docs.mulesoft.com/jp/gateway/1.9/flex-local-configuration-reference-guide)を参照してください。