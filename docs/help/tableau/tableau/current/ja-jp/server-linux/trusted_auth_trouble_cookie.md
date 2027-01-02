---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 936ce43ac6d9f2dfc00c700bc534b3006d93d451ce8c6db65452cab609b103e4
title: サード パーティ Cookie エラー
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/trusted_auth_trouble_cookie.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/trusted_auth_trouble_cookie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91d4e5e8069713d6db70e6dca595c0a9b04d589c98b6cd1f222251bdef5f61c3
description: Resolve third-party and first-party cookie restriction errors.
---
[メイン コンテンツに進む](#main-content)

# Cookie 制限エラー

ユーザーが Tableau Server にサインインしたとき、セッション Cookie はローカルのブラウザーに保存されています。保存された Cookie は、ユーザーの Tableau Server へのサインイン認証とサーバーへのアクセス許可を管理する方法です。Cookie はブラウザーのアドレス バーと同じドメインまたはサブドメインで設定されているので、ファーストパーティの Cookie とみなされます。ユーザーのブラウザーがファースト パーティの Cookie をブロックするように設定されている場合、ユーザーは Tableau Server にサインインできません。

埋め込みビュー経由で、または信頼できる認証が設定された環境で、ユーザーが Tableau Server にサインインする場合も、同じことが起こります。cookie は保存されます。しかし、この場合、ブラウザーは Cookie をサード パーティ Cookie として扱います。これは、Cookie がブラウザーのアドレス バーに表示されているものと異なるドメインで設定されていることが理由です。ユーザーの Web ブラウザーがサード パーティの Cookie をブロックするように設定されている場合、Tableau Serverの認証は失敗します。失敗しないようにするには、Web ブラウザーがサード パーティの Cookie を許可するように構成する必要があります。