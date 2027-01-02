---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ded9432629b942af885ac4eb3157046f9c9200151b01d422b2f8ad3eda393eba
title: サインイン時にロールを付与 (サインイン時にライセンスを付与)
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/grant_role.md
canonical_url: https://help.tableau.com/current/online/ja-jp/grant_role.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4996c4d8aeaf601fdda7c04a5693adb1c348587d551f5213a9e16df67caba51f
description: Use Grant role on sign in to license users in groups when they sign in to a site.
---
[メイン コンテンツに進む](#main-content)

# サインイン時にライセンスを付与

サインイン時にライセンスを付与 (サインイン時にロールを付与) すると、ライセンスのない特定グループのユーザーがライセンスを取得して Tableau サイトにサインインすることができます。これにより、管理者がライセンスを付与する作業が合理化され、ユーザーは Tableau を使用するためにライセンスを申請する必要がなくなります。

サイト ロール機能と最小サイト ロールの詳細については、[ユーザーのサイト ロールの設定](https://help.tableau.com/current/online/ja-jp/users_site_roles.htm)を参照してください。

たとえば、100 人の社員がいるマーケティング部門があり、そのうち 25 人のユーザーだけが Tableau Cloud にアクセスする必要がある場合を考えます。Tableau Cloud サイト管理者は、どの 25 人が Tableau を必要としているのかわかりません。Tableau Cloud 管理者は、Explorer に対する最小サイト ロールを持つ Marketing というユーザー グループを作成して、\[サインイン時にロールを付与\] を選択し、マーケティングにいる 100 人のすべてのメンバーをそのグループに追加します。グループ全体にライセンスを付与する代わりに、マーケティング部門の 25 人の Tableau ユーザーが Tableau Cloud サイトにサインインするときに Explorer ライセンスを付与します。Tableau Cloud を必要としないユーザーは、サインインしない限りライセンスを取得しません。

**注**: 利点とベスト プラクティスの詳細については、Tableau のデータ主導型組織向けの計画ツールである Tableau Blueprint にある[「サインイン時にロールを付与」](https://help.tableau.com/current/blueprint/ja-jp/bp_license_management.htm#grant-role-on-sign-in)を参照してください。

## サインイン時にロールを付与

新規または既存のグループで \[サインイン時にロールを付与\] を有効にできます。以下の手順では、サインイン時にロールを付与する方法について説明します。ライセンスを使用する資格のある対象者ではあるものの、使用しない可能性のある新しいユーザーを追加することができます。会社に多数の対象ユーザーがいるものの、Tableau ライセンスの数が限られている場合が例として考えられます。

1. サイトで新しいグループを追加します。
    
    1. 左側のナビゲーション ペインで **\[グループ\]** をクリックしてから、\[新しいグループ\] をクリックします。
    2. グループ名を入力します。
        
        ![グループ名、オンデマンド アクセス、ライセンス ユーザーのオプションを備えた \[新しいグループ\] フォーム。](Img/online_new_group.png)
    3. 必要に応じて、サイトが[使用量ベースのモデル](https://help.tableau.com/current/online/ja-jp/license_product_keys.htm#embedded-analytics-usagebased-license-model)でライセンスを取得している場合は、\[オンデマンド アクセスを許可する\] チェック ボックスをオンにします。
        
        詳細については、「[直接信頼によって構成された接続アプリを使用するオンデマンド アクセス](https://help.tableau.com/current/online/ja-jp/connected_apps_direct.htm)」または「[OAuth 2.0 信頼によって構成された接続済みアプリを使用するオンデマンド アクセス](https://help.tableau.com/current/online/ja-jp/connected_apps_eas.htm)」のいずれかを参照してください。
    4. \[サインイン時にロールを付与\] を選択し、グループの最小限のサイト ロールを選択します。この設定は、ライセンスとサイト ロールが、Tableau Cloud サイトにサインインするグループ ユーザーにのみプロビジョニングされることを意味します。
    5. \[作成\] をクリックします。
2. サイトにユーザーを追加するには、ユーザーのユーザー名 (メール アドレス形式) を個別に入力するか、CSV ファイルを使用してユーザーを一括でインポートします。
    
    ユーザーを一括で追加する場合は、[ユーザーのインポート](https://help.tableau.com/current/online/ja-jp/users_import.htm)に記載されている手順に従います。ユーザーのインポートは、[CSV インポート ファイルのガイドライン](https://help.tableau.com/current/online/ja-jp/csvguidelines.htm)を使用して作成する CSV ファイルを介して行います。
    
    ![サイト管理者は、電子メールでユーザーを追加したり、ファイルからインポートしたりできます。](/tableau/current/ja-jp/online/ja-jp/Img/users_add_online.png)
    
    ユーザー名でユーザーを追加する場合は、次の操作を行います。
    
    1. \[ユーザー\] ページで \[ユーザーの追加\] ボタンをクリックします。
    2. ユーザー名 (メール アドレス形式) を入力します。ユーザーを追加する際に Google、OIDC、SAML、Salesforce の認証を割り当てる方法については、[サイトへのユーザーの追加](https://help.tableau.com/current/online/ja-jp/sites_addusers.htm)を参照してください。
        
        複数のユーザーを追加する場合は、各ユーザー名をセミコロン (;) で区切ります。
        
        たとえば、「_tdavis@example.com; jjohnson@example.com; hwilson@example.com_」のように入力します。
    3. これらのユーザーのサイト ロールを \[ライセンスなし\] に設定します。
    4. \[ユーザーの追加\] をクリックします。
3. ライセンスのない、これらの新しいユーザーを新しいグループに追加します。
    
    - 左側のナビゲーション ペインで **\[グループ\]** をクリックしてから、グループの名前をクリックします。
    - グループ ページで、**\[ユーザーの追加\]** をクリックします。
        
        ![\[ユーザーの追加\] ボタンが表示されている \[グループ\] ページ。](Img/groups_addusers.png)
    - 追加するユーザーを選択して、**\[ユーザーの追加\]** をクリックします。

詳細については、「[グループを作成してユーザーを追加する](https://help.tableau.com/current/online/ja-jp/to_add_users_groups.htm)」を参照してください。

## "サインイン時にロールを付与" が有効になっているユーザー ロールを変更する

"サインイン時にロールを付与" を使用しているグループにユーザーが含まれる場合、そのユーザー ロールは、サインインの有無にかかわらず、ライセンスなしに設定したり、そのグループに設定された最小サイト ロールよりも低いロールにダウングレードしたりできません。ただし、管理者は、ユーザーのサイト ロールを手動でアップグレードできます。

ユーザーのサイト ロールをダウングレードするか、サイトからユーザーをライセンス解除するには、"サインイン時にロールを付与" が有効になっているグループからユーザーを削除します。

[エンド ユーザー ライセンス契約](https://mkt.tableau.com/legal/tableau_eula.pdf)の条項に従って、承認ユーザー ベースで付与されたライセンスは、新しいユーザーに恒久的に再割り当てすることができます。ユーザーは、より高いロールでサーバー ソフトウェアにアクセスすることを恒久的に停止する場合にのみ、下位のサイト ロール (ライセンスなしを含む) にダウングレードできます。

## "サインイン時にロールを付与" の影響を受けるユーザーを削除する

ユーザーがコンテンツを所有していない場合のみ、サイトからユーザーを削除できます。コンテンツを所有しているユーザーを削除しようとすると、ユーザーのサイト ロールはライセンスなしに設定され、すべてのグループから削除されますが、ユーザーはサイトから削除されません。コンテンツの所有者を削除するには、"サイト ロールの付与" が有効になっているグループから所有者を削除するか、コンテンツ所有権を別のユーザーに再割り当てします。詳細については、[ユーザーの表示、管理、削除](https://help.tableau.com/current/online/ja-jp/users_view.htm)ヘルプ トピックの「サイトからユーザーを削除」を参照してください。

既定の "すべてのユーザー" グループで "サイト ロールの付与" が有効になっている場合、コンテンツを所有しているユーザーをサイトから削除したり、ライセンスなしに設定したりできません。これらのユーザーを削除またはライセンス解除するには、コンテンツ所有権を別のユーザーに再割り当てしてから、ユーザーを削除またはライセンス解除します。

Tableau REST API を使用して、ワークブックのコンテンツ所有権を再度割り当てることができます。詳細については、REST API ヘルプの「[ワークブックを更新する](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_workbooks_and_views.htm#update_workbook)」を参照してください。REST API を使用して、サイトからユーザーを削除し、コンテンツ所有権を別のユーザーに転送することもできます。詳細については、REST API ヘルプの「[サイトからユーザーを削除する](https://help.tableau.com/current/api/rest_api/ja-jp/REST/rest_api_ref_users_and_groups.htm#remove_user_from_site)」を参照してください。

Tableau Cloud でのコンテンツ所有権の再割り当てに関する詳細については、[コンテンツ所有権の管理](https://help.tableau.com/current/online/ja-jp/owner.htm#change-the-owner-of-a-content-resource)を参照してください。