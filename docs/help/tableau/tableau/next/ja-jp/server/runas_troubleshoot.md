---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3b84b77f4d5b439ed7969d951b4cad11a40b1069881d459646d2be49894f693e
title: 実行ユーザーのトラブルシューティング
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe491f44f6243c5e6f9c5ecf81a93b2e9d4337f3193352e09fcad2df822c5a7a
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# 実行ユーザーのトラブルシューティング

[実行サービス アカウント](https://help.tableau.com/v0.0/server/ja-jp/runas.htm)トピックで説明したように、Tableau Server では、インストールされているマシンに対する管理レベルのアクセス権が必要です。したがって、実行サービス アカウントを更新すると、バックグラウンド プロセスによってそのアカウントに対する Tableau コンピューターでのパーミッションが設定されます。ただし、一部の複雑な展開シナリオでは、ローカルの Tableau Server コンピューター上で実行サービス アカウントのパーミッションを検証するか、手動で構成する必要がある場合があります。このセクションを使用して、展開内の Tableau Server を実行するマシンでパーミッションを構成する方法を検証してください。また、このセクションには、実行サービス アカウントに対するパーミッションの設定方法やセキュリティ ポリシーの構成方法について説明する手順も含まれています。

## このセクションの他の記事