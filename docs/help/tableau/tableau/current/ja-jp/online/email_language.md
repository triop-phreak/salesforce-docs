---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff7a1e72cfb7f0b15d5dafd48b05972be796bb3de066c0590dab89f87376d918
title: 招待メールの言語の設定
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/email_language.md
canonical_url: https://help.tableau.com/current/online/ja-jp/email_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a92c41b31f2fdb80edbe3792f5aa132bc2b8efdc282bc5f8356e9c346a8a30c5
description: Set the default language for invitation emails.
---
[メイン コンテンツに進む](#main-content)

# 招待メールの言語の設定

Tableau Cloud サイトまたは Tableau Cloud Manager (TCM) テナントに新しいユーザーを追加する際に、そのユーザーに送信されるサイトへの招待メール (ウェルカム通知とも呼ばれます) の既定の言語を設定できます。招待メール通知の言語を 1 つ設定するか、Tableau REST API または TCM REST API を使用してユーザーごとに言語を設定します。

## 方法 1: サイト レベルの既定の言語を設定する (Tableau Cloud のみ)

サイト レベルの \[メール言語\] 設定を適用すると、すべてのサイトへの招待メール通知で、統一された言語が使用されるようになります。新しい招待メール通知では、個別の言語が設定されていないユーザー (すべての新しいユーザー) に対して既定の言語が使用されます。既定の言語が設定されていない場合、ユーザーの招待メール通知は英語 (米国) で送信されます。

1. サイト管理者として [Tableau Cloud](https://online.tableau.com/) にサインインします。
2. 左側のナビゲーション ペインで、\[設定\] に移動し、\[メール言語\] までスクロールします。
3. \[言語\] ドロップダウンメニューから、サイトへの招待メール通知に使用する言語を選択します。
4. \[保存\] をクリックします。

## 方法 2: ユーザーの言語を設定する

のユーザーごとの方法では、地域チームのメンバーなど、個々のユーザーに対して言語を設定できます。ユーザーに言語が設定されていない場合、ユーザーの招待メール通知は英語 (米国) で送信されます。

### Tableau Cloud

サイト管理者は、Tableau REST API を使用して特定のユーザーの言語を設定できます。この方法で設定された言語は、そのユーザーの招待メール通知に適用されるサイト レベルの \[メール言語\] 設定よりも優先されます。

詳細については、「[サイトへのユーザー追加](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_users_and_groups.htm#add_user_to_site)」メソッドと「[ユーザー更新](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_users_and_groups.htm#update_user)」メソッドを参照してください。

### Tableau Cloud Manager (TCM)

クラウド管理者は、TCM REST API を使用して、テナントとサイトの特定のユーザーの言語を設定できます。TCM ユーザー (クラウド管理者) の言語を設定すると、テナント レベルの招待メール通知の言語が設定されます。サイト ユーザーの言語を設定すると、サイト レベルの招待メール通知の言語も設定され、サイト レベルで設定されている既定の \[メールの言語\] 設定よりも優先されます。

詳細については、「[テナント ユーザーの追加](https://help.tableau.com/current/api/cloud-manager/ja-jp/reference/index.html#tag/User-Methods/operation/createUserWithMultiRole)」メソッドと「[テナント ユーザーの更新](https://help.tableau.com/current/api/cloud-manager/ja-jp/reference/index.html#tag/User-Methods/operation/modifyUserWithMultiRole)」メソッドを参照してください。