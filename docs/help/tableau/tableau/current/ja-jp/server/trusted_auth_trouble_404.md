---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37a2ac4e412f0ca16bc2b09e96711426ced982003543a91f4634d5e7861b64d6
title: HTTP 404 - ファイルが見つかりません
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/current/server/ja-jp/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c786fc4fa880a1b9289471d524a21d3e8a0c6bb34378587334f7fc2a72e16df
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[メイン コンテンツに進む](#main-content)

# HTTP 404 - ファイルが見つかりません

存在しない Tableau Server URL をプログラム コードが参照したときに、このエラーが表示される可能性があります。Web ページが取得しようとしたときに検出できない無効な URL が Web サーバーによって構築された場合などです。

このエラーのもう 1 つの原因は、「 [Tableau Server への信頼できる IP アドレスまたはホスト名の追加](https://help.tableau.com/current/server/ja-jp/trusted_auth_trustIP.htm)する」で説明しているように、信頼済み Web サーバーを入力しなかった場合です。信頼済み Web サーバーを既に入力している場合は、IP アドレスまたはホスト名が正しいことを確認してください。