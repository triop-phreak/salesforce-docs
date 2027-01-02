---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b12c25607ee929a83e6ed6ad5b8d5efad30b5e91501a221d3fb38ab077fb5cb9
title: HTTP 404 - ファイルが見つかりません
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb9fb4c1c5c5c90c8713cd0ed71f635d5fb79f96ed23cbaa5f2d883ffedd76a0
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[メイン コンテンツに進む](#main-content)

# HTTP 404 - ファイルが見つかりません

存在しない Tableau Server URL をプログラム コードが参照したときに、このエラーが表示される可能性があります。Web ページが取得しようとしたときに検出できない無効な URL が Web サーバーによって構築された場合などです。

このエラーのもう 1 つの原因は、「 [Tableau Server への信頼できる IP アドレスまたはホスト名の追加](https://help.tableau.com/v0.0/server-linux/ja-jp/trusted_auth_trustIP.htm)する」で説明しているように、信頼済み Web サーバーを入力しなかった場合です。信頼済み Web サーバーを既に入力している場合は、IP アドレスまたはホスト名が正しいことを確認してください。