---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 670e52c342c1c110b1c0d46e528f1c425bc33c355bd5c15c1be022f588d73d3d
title: サーバー ライセンスの表示
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/view_licenses.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/view_licenses.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d10b5592a3aae0f4053b9ef2e3512d9bf329a92fbf992818d2712fc24ede178b
description: View Tableau Server licenses and product key information.
---
[メイン コンテンツに進む](#main-content)

# サーバー ライセンスの表示

サーバー管理者は、Tableau Server のライセンス情報やプロダクト キー情報を表示できます。

## Tableau Server Web UI からのライセンスの表示

Tableau Server の \[ライセンス\] ページに移動する方法は、単一サイトかマルチ サイトかで異なります。

- 単一サイトがあるサーバーで、\[設定\] および \[ライセンス\] をクリックします。
- 複数サイト サーバーのサイト メニューで \[すべてのサイトを管理\]、\[設定\]、および \[ライセンス\] をクリックします。
    
    **注:** \[すべてのサイトを管理\] オプションは、サーバー管理者としてサインインした場合にのみ表示されます。

このページには、ユーザーベース (期間) ライセンスまたはコアベース ライセンスを含め、サーバーでライセンス認証されているすべてのライセンスに関する情報が表示されます。

1. ブラウザーで TSM を開きます。
    
    http://<tsm-computer-name>:8850
2. **\[適用\]**、\[ライセンス発行\] の順にクリックします。
    
    表にはプロダクト キー、有効期限日、およびメンテナンスの有効期限が表示されます。
    
    **注**: TSM の Web UI では限られた量のライセンス情報しか得られません。ユーザーベースのライセンス (Creator、Explorer、および Viewer (ビューアー)) の各タイプの数を含め、その他のライセンス情報を表示するには、TSM CLI または Tableau Server の Web UI を使用します。

1. 最初のノード (TSM がインストールされているノード) で管理者としてコマンド プロンプトを開きます。
2. 次のコマンドを実行します。
    
    `tsm licenses list`

このコマンドは、Tableau Server の展開でライセンス認証されたライセンスを一覧表示します。

たとえば、5 つの Creator ライセンス、5 つの Explorer ライセンス、100 個の Viewer ライセンス、および データ管理 を持つサーバーは、次のようなコマンド出力を生成します。

![4 つの Tableau ライセンスのリストと、その有効期限の詳細。](/tableau/current/ja-jp/server-linux/ja-jp/Img/license_list.png)

次のフィールドが返されます。

- **KEY**: ライセンスを識別するグローバルに一意の 16 文字の文字列。
- **TYPE**: ライセンスの種類についての説明。
    - 期間: 期間ライセンスはサブスクリプション スケジュールにマップされ、更新する必要があります。有効期限は、\[LIC EXP\] フィールドに一覧表示されます。
    - 永続: 永続ライセンスは一度購入したら更新する必要はありませんが、MAINT EXP (メンテナンスの有効期限) は更新する必要があります。
    - コア: コア ライセンスは、特定の Tableau Server サービスを実行しているコンピューター上のコアの数にマップされるライセンスです。コア ライセンスを使用すると、ゲスト ユーザーがサーバー上のビューにアクセスしたり、他の Web サーバーに埋め込んだりできます。また、コア ライセンスでは、Explorer ユーザーと Viewer ユーザーを無制限に許可できます。
- **CREATOR**: Tableau Server の展開で発行された Creator ライセンスの数。
- **EXPLORER**: Tableau Server の展開で発行された Explorer ライセンスの数。
- **VIEWER**: Tableau Server の展開で発行された Viewer ライセンスの数。
- **DATA MANAGEMENT**: Tableau Server が データ管理 (`True` /`False`) でライセンスされています。[データ管理 について](https://help.tableau.com/current/server-linux/ja-jp/dm_overview.htm)を参照してください。
- **GUEST ACCESS**: Tableau Server がゲスト ユーザーに対してライセンスされています。[ゲスト ユーザー](https://help.tableau.com/current/server-linux/ja-jp/users_guest.htm)を参照してください。ゲスト ユーザーを利用するには、コア ライセンスが必要です。\[TYPE\] フィールドを参照してください。
- **LIC EXP**: ライセンスの有効期限が切れ、Tableau Server が動作を停止する日付。期間ライセンスの有効期限が切れます。\[TYPE\] フィールドを参照してください。ライセンスを更新するには、Tableau の[カスタマー ポータル](https://customer.tableausoftware.com/)にアクセスしてください。
- **MAINT EXP**: レガシー永続ライセンス (TYPE = 永続) にのみ適用されます。期間ライセンスの場合、このフィールドは `N/A` と出力されます。\[MAINT EXP\] には、Tableau Server 展開に対するメンテナンス契約の有効期限が切れる日付が表示されます。ライセンスのメンテナンス キーを更新するには、[プロダクト キーの有効期限と属性の更新](https://help.tableau.com/current/server-linux/ja-jp/license_refresh.htm)を参照してください。Tableau の[カスタマー ポータル](https://customer.tableausoftware.com/)にアクセスしてメンテナンスの購入履歴を表示し、追加のメンテナンスを購入してください。
- **UPDATABLE**:更新可能なサブスクリプション ライセンスかどうかを指定します (`True`/`False`)。
- **LBLM**: Tableau Server の展開に対してログインベースのライセンス管理 (LBLM) が有効かどうかを指定します (`True`/`False`)。有効にすると、ユーザーはプロダクト キーを入力するのではなく、Tableau Server にログインすることで、Tableau Desktop または Prep のインスタンスのライセンスを取得できます。LBLM の詳細については、[ログインベースのライセンス管理](https://help.tableau.com/current/server-linux/ja-jp/license_lblm.htm)を参照してください。
- **SERVER MANAGEMENT**: Tableau Server が Advanced Management (旧称 Server Management Add-on) (`True``False`) でライセンスされています。Advanced Management の詳細については、[Tableau Server 上の Tableau Advanced Management について](https://help.tableau.com/current/server-linux/ja-jp/itm_intro.htm)を参照してください。

**注**: Creator、Explorer、および Viewer (ビューアー) ユーザーのライセンスの期間は、存在する場合はユーザーベースのライセンス (期間ライセンス) の期間に従って設定されます。そのため、コアベースのライセンスが 1 つしかないサーバーでは Explorer ユーザーと Viewer (ビューアー) ユーザー、ゲスト ユーザー アクセスは無制限ですが、Creator ユーザーはありません。詳細については、[コアベース ライセンスが設定されているサーバーでロールベース ライセンスを使用する](https://help.tableau.com/current/server-linux/ja-jp/licensing_migrate_from_core.htm#user-based-with-core)を参照してください。