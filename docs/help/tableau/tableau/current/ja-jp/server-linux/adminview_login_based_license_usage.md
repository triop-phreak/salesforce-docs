---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f87e50ff8301ba858e8b550ca198e4c5de46fb12cf329141c1dc768284a8f88c
title: ログインベースのライセンス使用状況
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/adminview_login_based_license_usage.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/adminview_login_based_license_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d912b742b59bda47e0fe535df6169d8e2e3742cd5cdb5468bddbb4b65034a70
description: Use the Login-based License Usage view to monitor Creator seat activation when LBLM is enabled.
---
[メイン コンテンツに進む](#main-content)

# ログインベースのライセンス使用状況

**注:** ログインベースのライセンス管理 が Tableau Server で有効になっている場合、このビューは、サイト管理者とサーバー管理者のみが使用できます。管理ビューへの移動方法の詳細については、[管理ビュー](https://help.tableau.com/current/server-linux/ja-jp/adminview.htm) を参照してください。

\[ログインベースのライセンス使用状況\] ビューでは、サーバー管理者は、Tableau Cloud または Tableau Server のログインベースのライセンス認証の使用状況を表示できます。\[ログインベースのライセンス使用状況\] ビューでは、ライセンスをより効率的に管理し、ライセンス数の追加や削減の必要性を判断できます。このビューを使用することで、次の質問の答えが得られます。

- 組織内で Tableau Desktop または Tableau Prep Builder ライセンスを使用しているユーザーは誰か?
- Creator ロールは共有または転送されていますか?
- 使用されるべきではないコンピューターでアクティブ化が行われたライセンスはありますか?
- どのホストでアクティブ化を行っていますか?
- ユーザーに割り当てられているのはどのロールか?
- どの Tableau 製品でライセンスが使用中か?
- どの Tableau バージョンでライセンスが使用中か?
- Creator ロールを、Tableau Desktop または Tableau Prep Builder でアクティブ化しましたか。
- Creator シートは有効になっていますか?
- 使用中の Creator シートはいくつあるか?
- 使用されていない Creator シートはいくつあるか?
- Creator シートが最後に使用されたのはいつか?

![ログインベースのライセンス管理使用状況レポートの例。](/tableau/current/ja-jp/server-linux/ja-jp/Img/lblm_usage_report.png)

ログインベースのライセンス使用状況管理ビューを使用できるほかに、Tableau Server リポジトリの「ワークグループ」PostgreSQL データベース内のログインベースのライセンス使用状況データ ([`identity_ based_activation_reporting`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_reporting_anchor) [`identity_based_activation_user_role_change`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_user_role_change_anchor) および [`identity_based_activation_admin_view`](https://tableau.github.io/tableau-data-dictionary/2020.1/data_dictionary.htm#identity_based_activation_admin_view_anchor)) にアクセスすることもできます。このデータにアクセスするには、[Tableau Server リポジトリへのアクセスを有効にする](https://help.tableau.com/current/server/ja-jp/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository)必要があります。

### フィルター

レポート画面では、シートが最後に使用された日時を示す時間枠の変更、アクションのフィルター、ユーザー名のフィルター、列による並べ替えを行うことができます。

- **日数で表示されたタイム ウィンドウです。**ログインベースのライセンス管理 によってアクティブ化されたクライアントの利用状況データを表示する日数を入力します。過去 30 日～ 183 日間のデータを表示できます。
- **（すべて）。**すべてのフィルターをビューに適用します。
- **ライセンス認証済み。**ログインベースのライセンス管理 を使用してアクティブ化された Creator ユーザーを表示します。
- **使用中**。ログインベースのライセンス管理 を使用してアクティブ化され、シートが使用中になっている Creator ユーザーを表示します。
- **最終使用日**。ログインベースのライセンス管理 クライアントが最後に使用された日を表示します。
- **未割り当て**。ログインベースのライセンス管理 を使用してアクティブ化された Creator シートのうち、現在割り当てられていないシートを表示します。
- **ユーザー名。**指定したユーザーが使用中の ログインベースのライセンス管理 によるアクティブ化を表示します。

フィルター カードをポイントすると、ドロップダウン アイコンが表示されます。アイコンをクリックし、フィルターと一致するデータを含める (既定) か、フィルターと一致するデータを除外するかを指定します。

![\[値を含める\] と \[値を除外する\] の 2 つのオプションがあるドロップダウン メニュー。](Img/filter_include_exclude.png)

## **過去<nn>日間に使用された Creator シートはどれか?**

ダッシュボードのこの領域には、3 種類のライセンス (ライセンス認証、使用中、未割り当て) の一覧が表示されます。ライセンス認証、使用中、未割り当てのマークをポイントすると、Tableau のコピーの登録ユーザーを含む情報が表示されます。列見出しをクリックして、リストを並べ替えます。

## **過去 <nn> 日間使用されていない Creator シートはどれか**

ダッシュボードのこのエリアには、指定した期間に使用されたライセンスのリストが表示されます。タイムラインに、最後に使用された日付が表示されます。\[最終使用日\] マークをポイントすると、Tableau のコピーの登録ユーザーを含む情報が表示されます。