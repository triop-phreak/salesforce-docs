---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 316290e4523963b79bebb0ae0672d6cdf85f5df906692204102f66fa13b780c4
title: 共有スペース
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub-2/ch2-shared-space-about.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub-2/ch2-shared-space-about
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 00627381983a4ad84bb2e95d88d0b84565024edfb7f8bba30cd6ed8150867b5b
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
# 共有スペース

_共有スペース_​は、マルチテナント環境で実行される Mule インスタンスを含むリソースの拡張性の高いクラウドです。 CloudHub 2.0 は、サポートされている​[リージョン](https://docs.mulesoft.com/jp/cloudhub-2/ps-gather-setup-info#private-network-region)​ごとに 1 つの共有スペースを提供し、そこにインテグレーションアプリケーションをデプロイします。

共有スペースへのデプロイには、基盤となるインフラストラクチャのセットアップやメンテナンスは必要ありません。

次の条件を満たす場合、リージョン内の共有スペースにアプリケーションをデプロイできます。

- パブリッククラウドから分離する必要がない。
- アプリケーションをオンプレミスデータセンターに接続する必要がない。
- アプリケーションは (バニティドメイン名ではなく) ​`cloudhub.io`​ ドメイン名を使用できる。
- カスタム証明書を構成する必要がない。

次の機能には非公開スペースが必要です。

- アプリケーションのシングルテナント
- データセンターへのネットワーク接続 (VPN またはトランジットゲートウェイアタッチメント)
- バニティドメイン名
- カスタム証明書
- 非公開エンドポイント
- 静的アプリケーションソース IP アドレス

## [](#関連情報)関連情報

- [非公開スペース](https://docs.mulesoft.com/jp/cloudhub-2/ch2-private-space-about)