---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 761261689729cd5519c8b7f092226b17e604dfcaeba7892d9bbe214566b7c4ea
title: デスクトップ ライセンス レポートのトラブルシューティング
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/trouble_desk_license_rpts.md
canonical_url: https://help.tableau.com/current/server/ja-jp/trouble_desk_license_rpts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eef09dce7e6fb1c84d0c0b0a4e86c0ef4f4e2524de6e09773feeb3d8aa0056bb
description: Troubleshoot Desktop license reporting administrative views.
---
[メイン コンテンツに進む](#main-content)

# デスクトップ ライセンス レポートのトラブルシューティング

Tableau Server および Tableau Desktop のインスタンスが正しく設定されている場合、Tableau Desktop ライセンス使用状況の情報は、[Tableau Desktop ライセンスの使用状況](https://help.tableau.com/current/server/ja-jp/adminview_desktop_license_usage.htm) と [Tableau Desktop ライセンスの有効期限](https://help.tableau.com/current/server/ja-jp/adminview_desktop_license_expiration.htm) の 2 つの管理ビューで確認できます。これらのビューを表示できない場合は、以下の要件を確認してください。ビューは表示できるがデータが含まれていない場合は、Tableau Desktop 展開ガイドのトラブルシューティングに関するトピック[「ライセンス レポートのトラブルシューティング」](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_troubleshoot.htm#trouble)を使用して解決します。。Tableau Desktop の設定方法の詳細については、Tableau Desktop 導入ガイドの[「Desktop ライセンス レポートの設定」](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_reporting_admin.htm)を参照してください。

## 管理ビューを使用できない

デスクトップ ライセンス管理ビューは Tableau Server 管理者のみが使用できます。\[サーバー ステータス\] ページ (サイト メニューから \[すべてのサイトを管理\] を選択) に「デスクトップ ライセンスの使用率」および「デスクトップ ライセンスの使用期限」へのリンクが表示されない場合は、次を確認します。

- Tableau Server 管理者としてサインインしています。
- 管理者が Tableau Server 10.0 以降のバージョンを実行しており、ユーザーが Tableau Desktop バージョン以降を実行している。デスクトップ ライセンス レポートは Tableau Server および Tableau Desktop のバージョン 10.0 以降で使用できます。
- Tableau Server ではデスクトップ ライセンス レポートが有効化されている。(機能は既定で無効になっています。)詳細については、[「デスクトップ ライセンス レポートの有効化および構成」](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_reporting_admin.htm#enable)を参照してください。