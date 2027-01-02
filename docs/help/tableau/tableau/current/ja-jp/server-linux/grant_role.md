---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f11f5777fc2fdfe27ba90f5ab8b1c0cda196a72052ef5fbbed0c639930a84c7
title: サインイン時にロールを付与 (サインイン時にライセンスを付与)
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/grant_role.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/grant_role.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff7f1e0573ea58528fff952a201c3428107ad82693d0cc88db115433b679e9e3
description: Use Grant role on sign in to license users in groups when they sign in to a site.
---
[メイン コンテンツに進む](#main-content)

# サインイン時にライセンスを付与

サインイン時にライセンスを付与 (サインイン時にロールを付与) すると、ライセンスのない特定グループのユーザーがライセンスを取得して Tableau サイトにサインインすることができます。これにより、管理者がライセンスを付与する作業が合理化され、ユーザーは Tableau を使用するためにライセンスを申請する必要がなくなります。

サイト ロール機能と最小サイト ロールの詳細については、[ユーザーのサイト ロールの設定](https://help.tableau.com/current/server-linux/ja-jp/users_site_roles.htm)を参照してください。

たとえば、100 人のユーザーがいる Marketing という Active Directory のグループがあり、そのうち 25 人のユーザーだけが Tableau Server にアクセスする必要がある場合を考えます。サイト管理者またはサーバー管理者は、Active Directory グループ Marketing のすべてのユーザーをインポートし、Explorer に対する最小サイト ロールをこのグループに設定して、\[サインイン時にロールを付与\] を選択します。Marketing にいる Tableau ユーザーの誰かが Tableau サイトにサインインすると、Explorer ライセンスが付与されます。Tableau Server を必要としないユーザーは、サインインしない限りライセンスを取得しません。

**注**: 利点とベスト プラクティスの詳細については、Tableau のデータ主導型組織向けの計画ツールである Tableau Blueprint にある[「サインイン時にロールを付与」](https://help.tableau.com/current/blueprint/ja-jp/bp_license_management.htm#grant-role-on-sign-in)を参照してください。

## サインイン時にロールを付与

新規または既存のグループで \[サインイン時にロールを付与\] を有効にできます。以下の手順では、サインイン時にロールを付与する方法について説明します。ライセンスを使用する資格のある対象者ではあるものの、使用しない可能性のある新しいユーザーを追加することができます。会社に多数の対象ユーザーがいるものの、Tableau ライセンスの数が限られている場合が例として考えられます。

1. サイトで \[グループ\] をクリックしてから、\[グループの追加\] をクリックします。
    
    Active Directory のグループをインポートして新しいユーザーを追加します。インポートするグループの名前を入力し、表示されるリスト内でそのグループ名を選択します。
    
    ![Active Directory からグループをインポートするためのダイアログ。](/tableau/current/ja-jp/server-linux/ja-jp/Img/import_AD_group1.png)
2. ユーザーの最小サイト ロールを選択し、\[サインイン時にロールを付与\] を選択します。
    
    選択した Active Directory グループのすべてのユーザーが、ライセンスのないユーザーとしてインポートされます。グループに設定した最小サイト ロールは、Tableau Server にサインインするグループ ユーザーにのみ付与されます。
    
    ![サイト ロール ドロップダウンを展開し、サイト管理者 Explorer を選択した状態で、Active Directory からグループをインポートするためのダイアログ。](/tableau/current/ja-jp/server-linux/ja-jp/Img/import_AD_group2.png)
3. \[インポート\] をクリックします。

**注:** \[サインイン時にロールを付与\] をローカル グループで有効化することもできます。グループのメンバーが Tableau Server にサインインするときに、最小のサイト ロールを付与できるようになります。詳細については、[ローカル グループの作成](https://help.tableau.com/current/server-linux/ja-jp/groups_create_local.htm)を参照してください。

## "サインイン時にロールを付与" が有効になっているユーザー ロールを変更する

"サインイン時にロールを付与" を使用しているグループにユーザーが含まれる場合、そのユーザー ロールは、サインインの有無にかかわらず、ライセンスなしに設定したり、そのグループに設定された最小サイト ロールよりも低いロールにダウングレードしたりできません。ただし、管理者または十分な権限を持つ管理者プロファイルを持つユーザーは、ユーザーのサイト ロールを手動でアップグレードできます。

ユーザーのサイト ロールをダウングレードするか、サイトからユーザーをライセンス解除するには、"サインイン時にロールを付与" が有効になっているグループからユーザーを削除します。

[エンド ユーザー ライセンス契約](https://mkt.tableau.com/legal/tableau_eula.pdf)の条項に従って、承認ユーザー ベースで付与されたライセンスは、新しいユーザーに恒久的に再割り当てすることができます。ユーザーは、より高いロールでサーバー ソフトウェアにアクセスすることを恒久的に停止する場合にのみ、下位のサイト ロール (ライセンスなしを含む) にダウングレードできます。

## "サインイン時にロールを付与" の影響を受けるユーザーを削除する

ユーザーがコンテンツを所有していない場合のみ、サイトからユーザーを削除できます。コンテンツを所有しているユーザーを削除しようとすると、ユーザーのサイト ロールはライセンスなしに設定され、すべてのグループから削除されますが、ユーザーはサイトから削除されません。コンテンツの所有者を削除するには、"サイト ロールの付与" が有効になっているグループから所有者を削除するか、コンテンツ所有権を別のユーザーに再割り当てします。詳細については、[ユーザーの表示、管理、削除](https://help.tableau.com/current/server-linux/ja-jp/users_view.htm)ヘルプ トピックの「サイトからユーザーを削除」を参照してください。

既定の "すべてのユーザー" グループで "サイト ロールの付与" が有効になっている場合、コンテンツを所有しているユーザーをサイトから削除したり、ライセンスなしに設定したりできません。これらのユーザーを削除またはライセンス解除するには、コンテンツ所有権を別のユーザーに再割り当てしてから、ユーザーを削除またはライセンス解除します。

Tableau REST API を使用して、ワークブックのコンテンツ所有権を再度割り当てることができます。詳細については、REST API ヘルプの「[ワークブックを更新する](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_workbooks_and_views.htm#update_workbook)」を参照してください。REST API を使用して、サイトからユーザーを削除し、コンテンツ所有権を別のユーザーに転送することもできます。詳細については、REST API ヘルプの「[サイトからユーザーを削除する](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_users_and_groups.htm#remove_user_from_site)」を参照してください。

Tableau Server でのコンテンツ所有権の変更に関する詳細については、[コンテンツ所有権の管理](https://help.tableau.com/current/server-linux/ja-jp/owner.htm#change-the-owner-of-a-content-resource)を参照してください。