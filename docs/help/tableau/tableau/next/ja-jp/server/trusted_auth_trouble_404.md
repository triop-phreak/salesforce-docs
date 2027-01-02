---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8fbe3832e69e0172bd7b96dc51d10f8c8ffaf4d3dc3fdced7e31a4f614160b2
title: HTTP 404 - ファイルが見つかりません
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3c72d4e9b81910daf90f5cc7a710d838a63d865473e4227c2a910f95d5979acb
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[メイン コンテンツに進む](#main-content)

# HTTP 404 - ファイルが見つかりません

存在しない Tableau Server URL をプログラム コードが参照したときに、このエラーが表示される可能性があります。Web ページが取得しようとしたときに検出できない無効な URL が Web サーバーによって構築された場合などです。

このエラーのもう 1 つの原因は、「 [Tableau Server への信頼できる IP アドレスまたはホスト名の追加](https://help.tableau.com/v0.0/server/ja-jp/trusted_auth_trustIP.htm)する」で説明しているように、信頼済み Web サーバーを入力しなかった場合です。信頼済み Web サーバーを既に入力している場合は、IP アドレスまたはホスト名が正しいことを確認してください。