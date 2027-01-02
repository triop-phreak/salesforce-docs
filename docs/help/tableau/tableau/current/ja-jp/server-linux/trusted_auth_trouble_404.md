---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4a77f85e74766e1fafbca9e4241e385172c0a1fcf2bf049e3b2038cf26cc0e38
title: HTTP 404 - ファイルが見つかりません
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d2a2799686cd156a07bcf597e0dafe443f93e822592bd7b885362afb99d6a5d
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[メイン コンテンツに進む](#main-content)

# HTTP 404 - ファイルが見つかりません

存在しない Tableau Server URL をプログラム コードが参照したときに、このエラーが表示される可能性があります。Web ページが取得しようとしたときに検出できない無効な URL が Web サーバーによって構築された場合などです。

このエラーのもう 1 つの原因は、「 [Tableau Server への信頼できる IP アドレスまたはホスト名の追加](https://help.tableau.com/current/server-linux/ja-jp/trusted_auth_trustIP.htm)する」で説明しているように、信頼済み Web サーバーを入力しなかった場合です。信頼済み Web サーバーを既に入力している場合は、IP アドレスまたはホスト名が正しいことを確認してください。