---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f5151165cbbd2c69f654c187ced93280d5d7250849a482f5c8de1883a9f287c
title: 実行ユーザーのトラブルシューティング
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/current/server/ja-jp/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bacc4820b7b53a9c1f58f414244d68f75ca4734c2bf1b9448b0ba3997593ed9f
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# 実行ユーザーのトラブルシューティング

[実行サービス アカウント](https://help.tableau.com/current/server/ja-jp/runas.htm)トピックで説明したように、Tableau Server では、インストールされているマシンに対する管理レベルのアクセス権が必要です。したがって、実行サービス アカウントを更新すると、バックグラウンド プロセスによってそのアカウントに対する Tableau コンピューターでのパーミッションが設定されます。ただし、一部の複雑な展開シナリオでは、ローカルの Tableau Server コンピューター上で実行サービス アカウントのパーミッションを検証するか、手動で構成する必要がある場合があります。このセクションを使用して、展開内の Tableau Server を実行するマシンでパーミッションを構成する方法を検証してください。また、このセクションには、実行サービス アカウントに対するパーミッションの設定方法やセキュリティ ポリシーの構成方法について説明する手順も含まれています。

## このセクションの他の記事