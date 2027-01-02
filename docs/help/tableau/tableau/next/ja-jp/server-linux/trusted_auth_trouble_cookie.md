---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 236773fb6c813b58d36d60c6181c6a5f0b36205e3ec667bcbceac1f0c13f882c
title: サード パーティ Cookie エラー
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/trusted_auth_trouble_cookie.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/trusted_auth_trouble_cookie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91d4e5e8069713d6db70e6dca595c0a9b04d589c98b6cd1f222251bdef5f61c3
description: Resolve third-party and first-party cookie restriction errors.
---
[メイン コンテンツに進む](#main-content)

# Cookie 制限エラー

ユーザーが Tableau Server にサインインしたとき、セッション Cookie はローカルのブラウザーに保存されています。保存された Cookie は、ユーザーの Tableau Server へのサインイン認証とサーバーへのアクセス許可を管理する方法です。Cookie はブラウザーのアドレス バーと同じドメインまたはサブドメインで設定されているので、ファーストパーティの Cookie とみなされます。ユーザーのブラウザーがファースト パーティの Cookie をブロックするように設定されている場合、ユーザーは Tableau Server にサインインできません。

埋め込みビュー経由で、または信頼できる認証が設定された環境で、ユーザーが Tableau Server にサインインする場合も、同じことが起こります。cookie は保存されます。しかし、この場合、ブラウザーは Cookie をサード パーティ Cookie として扱います。これは、Cookie がブラウザーのアドレス バーに表示されているものと異なるドメインで設定されていることが理由です。ユーザーの Web ブラウザーがサード パーティの Cookie をブロックするように設定されている場合、Tableau Serverの認証は失敗します。失敗しないようにするには、Web ブラウザーがサード パーティの Cookie を許可するように構成する必要があります。