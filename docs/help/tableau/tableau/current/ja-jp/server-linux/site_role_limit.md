---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e3c7bfc48e7347b08ac5401a72a20b1046033897747252195f0da53441819f9
title: サイト ロールの制限の管理
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/site_role_limit.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/site_role_limit.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4cc7fe1a0ce8b26b3efbb42e0aff6a727ef0e8d8d8c3b99c7184debc451b39bc
description: Set maximum license limits per site role on a Tableau Server site.
---
[メイン コンテンツに進む](#main-content)

# サイト ロールの制限の管理

サーバー管理者はサイト ロールの制限を作成して、特定のサイトで使用できる各種類 (Creator、Explorer、または Viewer) のライセンスの最大数を設定できます。サーバー管理者がサイト ロールの制限を設定した後、サイト管理者はそのサイト ロールの制限数までユーザーを追加できます (このとき、ライセンスが自動的に使用されます)。ユーザーがサーバー全体で複数のサイトのメンバーである場合、そのユーザーは各サイトのロール制限に対してカウントされますが、ライセンスは 1 つのみ (サーバー上で最も高いサイト ロールに対応) 使用します。サーバー管理者は、サイト ロールの制限に対してカウントされません。

各サイト ロールの機能の詳細については、Tableau Server ヘルプの[ライセンス発行の概要](https://help.tableau.com/current/server-linux/ja-jp/license_server_overview.htm#userbased-licenses)で「ユーザーベースのライセンス」を参照してください。サーバー管理者がサイト ロールの制限を設定する方法については、[サイト設定リファレンス](https://help.tableau.com/current/server-linux/ja-jp/sites_add.htm)を参照してください。

## サイトでロールの制限を作成する

サイト管理者がユーザーを管理できるようにする前に、サーバー ライセンスを表示して、サーバー間でライセンスを割り当てる方法を決定するか、新しいユーザーのための容量をサーバーに追加できます。

サーバー管理者は、Web UI の \[設定\] ページか [REST API](https://help.tableau.com/v2020.1/api/rest_api/en-us/REST/rest_api_whats_new.htm#whats-new-rest-api-37-for-tableau-server-20201-and-tableau-online) を使用してサイト ロールの制限を構成できます。

サイトでサイト ロールの制限を設定するには、次のようにします。

1. サイトの \[設定\] ページの \[全般\] タブに移動します。
    - サイトが 1 つである場合は、サイド ナビゲーションで \[設定\] をクリックし、\[全般\] をクリックします。
    - 複数のサイトがある場合は、構成するサイトを選択してから、\[設定\] をクリックし、\[全般\] をクリックします。
2. \[ユーザーの管理\] で、サーバー管理者とサイト管理者がユーザーを追加および削除できることを指定します。
3. \[ユーザー数を制限\] で、\[サイト ロール制限\] を選択します。
4. Creator、Explorer、Viewer についての制限を設定します。
5. \[保存\] をクリックします。

サーバー管理者がサイト ロールの制限を設定する際は、次の制限が適用されます。

- サイト ロールの制限は、サーバー上でライセンス認証された当該の種類のライセンス数を超えることはできません。
- サイト ロールの制限を、そのサイトに既に存在するそのサイト ロールのユーザー数より小さくすることができません。
- ある種類のライセンスに制限を設定する場合は、すべての種類のライセンスに制限を設定する必要があります。
- あるロールの制限を空白のままにした場合は、サーバーのライセンス制限が使用されます。

## サイト ロールの制限に達した場合

サイトが Explorer に対して設定されたロール制限に達していない場合、Explorer としてサイトに追加されたユーザーは Explorer ライセンスを使用します。ロールの制限に達している場合は、次のように処理されます。

- より高いレベルのライセンスが使用可能である場合、ユーザーは Explorer としてサイトに追加されますが、Creator ライセンスが使用されます。
- より高いライセンスが使用可能でない場合、ユーザーはライセンスのないユーザーとしてサイトに追加されます。

サイト ロールの制限は、特定のサイト ロールとは異なるライセンスを使用しているユーザー (Explorer ライセンスを使用している Viewer (ビューアー) など) の影響を受ける可能性があります。この場合、管理者はそれらのユーザーのライセンスを解除し、サイト ロール クォータを更新することができます。ライセンス発行に関する問題のトラブルシューティング方法の詳細については、[ライセンス発行のトラブルシューティング](https://help.tableau.com/current/server-linux/ja-jp/unlicensed.htm)を参照してください。