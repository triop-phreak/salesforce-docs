---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a7c373106ba0e14e9b129897afe28263d6aa176df24d45aaaa707acdf69dc49b
title: デスクトップ ライセンス レポートのトラブルシューティング
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/trouble_desk_license_rpts.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/trouble_desk_license_rpts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b43d562dda9a6dcc95556266fe467ff07207502c4e57c211ddac658f9203625
description: Troubleshoot Desktop license reporting administrative views.
---
[メイン コンテンツに進む](#main-content)

# デスクトップ ライセンス レポートのトラブルシューティング

Tableau Server および Tableau Desktop のインスタンスが正しく設定されている場合、Tableau Desktop ライセンス使用状況の情報は、[Tableau Desktop ライセンスの使用状況](https://help.tableau.com/v0.0/server/ja-jp/adminview_desktop_license_usage.htm) と [Tableau Desktop ライセンスの有効期限](https://help.tableau.com/v0.0/server/ja-jp/adminview_desktop_license_expiration.htm) の 2 つの管理ビューで確認できます。これらのビューを表示できない場合は、以下の要件を確認してください。ビューは表示できるがデータが含まれていない場合は、Tableau Desktop 展開ガイドのトラブルシューティングに関するトピック[「ライセンス レポートのトラブルシューティング」](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_troubleshoot.htm#trouble)を使用して解決します。。Tableau Desktop の設定方法の詳細については、Tableau Desktop 導入ガイドの[「Desktop ライセンス レポートの設定」](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_reporting_admin.htm)を参照してください。

## 管理ビューを使用できない

デスクトップ ライセンス管理ビューは Tableau Server 管理者のみが使用できます。\[サーバー ステータス\] ページ (サイト メニューから \[すべてのサイトを管理\] を選択) に「デスクトップ ライセンスの使用率」および「デスクトップ ライセンスの使用期限」へのリンクが表示されない場合は、次を確認します。

- Tableau Server 管理者としてサインインしています。
- 管理者が Tableau Server 10.0 以降のバージョンを実行しており、ユーザーが Tableau Desktop バージョン以降を実行している。デスクトップ ライセンス レポートは Tableau Server および Tableau Desktop のバージョン 10.0 以降で使用できます。
- Tableau Server ではデスクトップ ライセンス レポートが有効化されている。(機能は既定で無効になっています。)詳細については、[「デスクトップ ライセンス レポートの有効化および構成」](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_reporting_admin.htm#enable)を参照してください。