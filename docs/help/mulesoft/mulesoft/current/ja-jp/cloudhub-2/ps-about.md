---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4f0fd825894900100da8595652938068a2746db3985fa536060b6601d5564373
title: 非公開スペース
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub-2/ps-about.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub-2/ps-about
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a5b652e25b4ef64be5d0e9c13d2af1af19f15c25542eec3fba31a7106a8268c0
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
# 非公開スペース

_非公開スペース_​は、アプリケーションを実行する CloudHub 2.0 の仮想、非公開、および分離領域です。 同じリージョンまたは異なるリージョンに複数の非公開スペースを作成できます。

非公開イントラネットを非公開スペースに接続して、1 つの非公開ネットワークとして機能させます。

各非公開スペースで、次の情報を定義します。

- この非公開スペースにデプロイされたアプリケーションが実行される仮想クラウドである​_非公開ネットワーク_​。
- Anypoint VPN またはトランジットゲートウェイ接続を介した、非公開ネットワークから外部ネットワークへの接続。
- アプリケーションを非公開スペースにデプロイするときに使用できるドメインを定義する TLS コンテキスト。
- 非公開スペースへのインバウンドおよびアウトバウンドトラフィックを許可およびブロックするファイアウォールルール。
- 非公開スペースへのデプロイを許可する環境とビジネスグループ。
- ログの転送先 (Anypoint Monitoring または Splunk などの外部サービス)。

## [](#非公開ネットワーク)非公開ネットワーク

非公開ネットワークを作成するときは、非公開スペース内のアプリケーションで使用する IP アドレスの範囲、アプリケーションが実行されるリージョン、および必要に応じて内部 DNS サーバーを関連付けて、カスタムドメインへの要求を解決します。

非公開スペースでは、Amazon リージョンがサポートされています。 1 つの Amazon リージョンで複数の非公開スペースを設定できるため、QA 環境やステージング環境など、本番環境と本番以外の環境用に分離された個別のネットワークをセットアップできます。

## [](#非公開ネットワーク接続)非公開ネットワーク接続

次の方法を使用して、非公開スペースを非公開ネットワークに接続できます。

- [Anypoint 仮想プライベートネットワーク](https://docs.mulesoft.com/jp/cloudhub-2/ps-vpn-about)
- [トランジットゲートウェイアタッチメント](https://docs.mulesoft.com/jp/cloudhub-2/ps-tgw-about)

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">ルーティングを設定する前に、ネットワークを統合して接続数を可能な限り少なく抑えてください。 接続の数には関係なく、非公開スペースごとに最大 95 件のルートテーブルエントリが許可されます。</td></tr></tbody></table>

## [](#tls-コンテキスト)TLS コンテキスト

CloudHub 2.0 では、Transport Layer Security (TLS) コンテキストの使用により、クライアントがカスタムドメインを使用して、非公開スペースにデプロイされたアプリケーションに到達できます。

非公開スペースをセットアップする場合、アプリケーションを非公開スペースにデプロイするときに使用可能なドメインを定義する Transport Layer Security (TLS) コンテキストを設定します。

アプリケーションを非公開スペースにデプロイする場合、TLS コンテキストのドメインを使用して、クライアントがインターネットからアプリケーションに到達するために使用する複数のエンドポイントを設定します。 TLS コンテキストのドメインにワイルドカードが含まれる場合、アプリケーション名や組織などの省略可能なサブドメインを設定できます。 必要な数のエンドポイントを作成できます。

カスタムドメインに加えて、アプリケーションがリスンするベースパスとは異なるパスからアクセスできるように、アプリケーションを設定できます。

## [](#ファイアウォールルール)ファイアウォールルール

非公開スペースとの間のトラフィックを制御します。 デフォルトでは、CloudHub 2.0 は非公開スペースへのすべてのトラフィックをブロックし、指定されたポートを介した接続を許可するファイアウォールルールを提供します。 追加のファイアウォールルールを設定して、非公開スペースへのトラフィックを制御し、カスタムポートを公開またはブロックし、アプリケーションへの要求をブロックできます。

非公開スペースでは負荷分散が提供され、アプリケーションへのインバウンドトラフィックが複数のレプリカに分散されます。

ファイアウォールルールと TLS コンテキスト設定を組み合わせることで、外部サービスがアプリケーションに到達する方法を微調整できます。

## [](#関連情報)関連情報

- [非公開スペースの作成](https://docs.mulesoft.com/jp/cloudhub-2/ps-create-configure)
- [VPN 接続の作成](https://docs.mulesoft.com/jp/cloudhub-2/ps-create-configure-vpn)
- [トランジットゲートウェイアタッチメントの作成](https://docs.mulesoft.com/jp/cloudhub-2/ps-create-configure-tgw)
- [非公開スペースの設定](https://docs.mulesoft.com/jp/cloudhub-2/ps-configure)
- [非公開スペースのドメインおよび証明書 (TLS コンテキスト) の設定](https://docs.mulesoft.com/jp/cloudhub-2/ps-config-domains)
- [非公開スペースとの間のトラフィックを管理するためのファイアウォールルールの設定](https://docs.mulesoft.com/jp/cloudhub-2/ps-config-fw-rules)
- [ビジネスグループと環境の非公開スペースへの関連付け](https://docs.mulesoft.com/jp/cloudhub-2/ps-config-env)
- [非公開スペースにデプロイされたアプリケーションのエンドポイントとパスの設定](https://docs.mulesoft.com/jp/cloudhub-2/ch2-config-endpoints-paths)