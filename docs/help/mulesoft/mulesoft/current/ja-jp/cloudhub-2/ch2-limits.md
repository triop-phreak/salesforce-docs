---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ab6d6e71bee5c1c7e00443d6f47802b59430f3bf4d1f986a7732a0fe54420661
title: CloudHub 2.0 の制限
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/cloudhub-2/ch2-limits.md
canonical_url: https://docs.mulesoft.com/jp/cloudhub-2/ch2-limits
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 825351ee633170b62f3042298f3c7adf042abce771557377e7bcb7d29642d3f1
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
# CloudHub 2.0 の制限

CloudHub 2.0 には次の制限があります。

ビジネスグループあたりの環境数

200

組織あたりの非公開スペース数

100

非公開スペースあたりの接続数

5.接続が冗長でない場合は 10。

非公開スペースあたりの VPN 数

10

トランジットゲートウェイの接続

非公開スペースあたり 5 (使用可能なネットワーク接続エンタイトルメントの数によって異なる)

HTTP ヘッダー長 (​`maxHeaderLength`​)

32K

最大 HTTP 要求サイズ

1 GB

最大 HTTP 要求タイムアウト

300 秒

最大イングレス URI サイズ

4 KB

ファイアウォールルール数 (インバウンド)

300

ファイアウォールルール数 (アウトバウンド)

300

アプリケーションサイズ

最大 350 MB

アプリケーションプロパティ

300

アプリケーションプロパティキーと値

1024 文字

非公開スペースあたりのカスタム TLS コンテキスト

50

TLS コンテキストでのクライアント証明書の最大数

クライアント証明書の数に制限はありませんが、ストアファイルサイズに制限があります。

TLS コンテキストでは 1 つのキーストアと 1 つのトラストストアを参照できますが、それらにはそれぞれファイルサイズ制限があります。

- トラストストアの最大ファイルサイズ: 131072 バイト (128 KB)
- 種別 JKS、JCEKS、PKCS12 のキーストアの最大ファイルサイズ: 40960 バイト (40 KB)。
- 種別 PEM のキーストアの最大ファイルサイズ:
    
    - 証明書ファイル: 4096 バイト (4 KB)。
    - CA パス証明書ファイル: 28672 バイト (28 KB)。

POST 要求のイングレスコントローラー ​`content-length`​

0 以上。 値が 0 の場合も、​`content-length`​ は POST 要求に含まれている必要があります。

Anypoint Platform CloudHub 2.0 API レート制限

リモート IP アドレスあたり 15 要求/秒。

Exchange での制限についての詳細は、​[「アセット制限」](https://docs.mulesoft.com/jp/exchange/asset-versions#asset-limits)​を参照してください。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">制限は変更される場合があります。</td></tr></tbody></table>