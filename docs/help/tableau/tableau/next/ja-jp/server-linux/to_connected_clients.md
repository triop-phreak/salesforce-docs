---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 650b6ac304fe56cfd6ef9768ff84be4daea58e9ec931284f88defa6c027e2491
title: 接続されているクライアントから直接サイトにアクセス
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/to_connected_clients.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 02d018aa17ee810c90a512c72948f9acfbcbf9787cc37c7a77f81f36d1cbdf52
description: Manage direct access to sites from connected Tableau clients.
---
[メイン コンテンツに進む](#main-content)

# 接続されているクライアントからサイトにアクセス

既定では、Tableau Server でユーザーは Tableau _クライアント_からサイトに直接アクセスできます。ユーザーが初めてクライアントからサインインするときに認証資格情報を入力すると、アクセスが許可されます。この場合のクライアントは、Tableau Server と情報を交換できる Tableau アプリケーションまたはサービスです。Tableau クライアントの例として、Tableau Desktop、Tableau Prep Builder、および Tableau Mobile があります。

Tableau Server は、ユーザーがクライアントからサインインした際にユーザーを一意的に識別するセキュアな更新トークンを作成し、_接続済みのクライアント_を確立します。