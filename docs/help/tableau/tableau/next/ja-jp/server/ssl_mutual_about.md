---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b862eb6629fd2def601ad5558dc5ee33505907cc609e411a6ab88cee05a753e0
title: 相互 SSL 認証のしくみ
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/ssl_mutual_about.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/ssl_mutual_about.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2883c993addc3bfc3e2e39fbaec41c9a37a6a6e1ead448806165e5ae2892b490
description: Understand how mutual SSL authentication works with Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# 相互 SSL 認証のしくみ

相互 (または 2 方向) SSL 認証では、暗号化されたデータ ストリーム、サーバーおよびクライアントの両方の相互認証、および直接アクセスの利便性を組み合わせて提供します。Tableau Serverで相互 SSL を使用するには、以下が必要です。

- Tableau Server で構成される外部 SSL
- Tableau Server 用の信頼できる CA により発行された SSL 証明書。ファイルは CA 証明書ファイルを連結したものです。"CA" は、Tableau Server に接続するクライアント コンピューターに証明書を発行する_認証局_です。CA 証明書ファイルをアップロードするアクションによって信頼が確立されます。これにより、Tableau Server はクライアント コンピューターによって提示される個々の証明書を認証できます。
- Tableau Server に接続する各クライアントの証明書。
- 相互 SSL を使用するように構成された Tableau Server。

Tableau Server およびクライアントは相互に有効な証明書があることを確認し、Tableau Server はクライアント証明書内のユーザー名に基づいてユーザーを認証します。

次のイメージは、相互 SSL で発生するイベントの流れについてより詳しく示しています。

![Tableau Server ユーザーと Tableau Server 間の通信プロセスを示す図。](/tableau/next/ja-jp/server/ja-jp/Img/ssl_mutual02.png)

1. ユーザーは Tableau Server に移動します。
2. Tableau Server が SSL 証明書をクライアント コンピュータに送信します。
3. クライアント コンピュータで Tableau Server 証明書を検証します。
4. クライアント コンピュータにより証明書が Tableau Server に送信されます。
5. Tableau Server がクライアント証明書を認証します。
6. Tableau Serverはクライアント証明書内のユーザー名を参照してユーザーを認証します。