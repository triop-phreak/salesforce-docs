---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 86b98510db22b0204b6ebbeb0bd935bc0233d6716dc7002e21391cff5699b255
title: グループを作成してユーザーを追加する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/to_add_users_groups.md
canonical_url: https://help.tableau.com/current/online/ja-jp/to_add_users_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b2193fd62f01ad96555de03fbdf138cd0a3d2ea57f5cd1ffedc611a7922b35b
description: Create a group and add users to it on Tableau Cloud.
---
[メイン コンテンツに進む](#main-content)

# グループを作成してユーザーを追加する

サイト管理者は、複数のユーザーを管理しやすくするために、Tableau Cloud ユーザーをグループにまとめることができます。グループは、ユーザー (サイト管理者、プロジェクト所有者、コンテンツ所有者など) が Tableau コンテンツのパーミッション ルールを適用するために使用することもできます。

ユーザーは複数のグループに所属できます。

## グループの作成

1. サイトで **\[グループ\]** をクリックし、\[新規グループ\] をクリックします。
2. グループの名前を入力します。
    
    ![グループ名、オンデマンド アクセス、ライセンス ユーザーのオプションを備えた \[新しいグループ\] フォーム。](Img/online_new_group.png)
3. オプションとして、次のいずれかまたは両方を実行します。
    
    1. サイトが[埋め込み分析](https://help.tableau.com/current/online/ja-jp/license_product_keys.htm#embedding)の使用量ベースのモデルでライセンスを取得している場合は、\[オンデマンド アクセスを許可する\] チェック ボックスを選択して、ワークフローを埋め込むためのオンデマンド アクセス機能を有効にします。
        
        詳細については、「[直接信頼によって構成された接続アプリを使用するオンデマンド アクセス](https://help.tableau.com/current/online/ja-jp/connected_apps_direct.htm#ondemand)」または「[OAuth 2.0 信頼によって構成された接続済みアプリを使用するオンデマンド アクセス](https://help.tableau.com/current/online/ja-jp/connected_apps_eas.htm#ondemand)」のいずれかを参照してください。
    2. \[サインイン時にロールを付与\] を選択し、グループの最小限のサイト ロールを選択します。詳細については、[サインイン時にライセンスを付与](https://help.tableau.com/current/online/ja-jp/grant_role.htm)を参照してください。
4. \[作成\] をクリックします。

**注:** Tableau Cloud サイトに追加されたすべてのユーザー (オンデマンド アクセスのユーザーを除く) は、自動的に \[すべてのユーザー\] グループのメンバーになります。既定では、\[すべてのユーザー\] グループはすべてのサイトに存在します。このグループは削除できませんが、このグループのパーミッションを設定することはできます。

## ユーザーをグループに追加 (ユーザー ページ)

- サイトで、\[ユーザー\] をクリックします。
- グループに追加するユーザーを選択し、\[アクション\] > \[グループ メンバーシップ\] を選択します。
    
    ![表示名を含むユーザー リスト。そのうち 2 つがグループ アクションの一部として選択されています。](/tableau/current/ja-jp/online/ja-jp/Img/users7.png)
- グループを選択し、\[保存\] をクリックします。

## ユーザーをグループに追加 (グループ ページ)

- 左側のナビゲーション ペインで **\[グループ\]** をクリックしてから、グループの名前をクリックします。
- グループ ページで、**\[ユーザーの追加\]** をクリックします。
    
    ![\[ユーザーの追加\] ボタンが表示されている \[グループ\] ページ。](Img/groups_addusers.png)
- 追加するユーザーを選択して、**\[ユーザーの追加\]** をクリックします。

![各ユーザー名の前にチェックボックスがある \[ユーザーの追加\] 画面。](Img/groups_addusers2.png)

## アサーションを使用した動的グループ メンバーシップ

2024 年 6 月 (Tableau 2024.2) 以降、OIDC 認証または SAML 認証が構成されている場合、またはワークフローを埋め込むために Tableau 接続済みアプリまたは統合アクセス トークン (UAT) を使用している場合は、アサーションを通じてグループ メンバーシップを動的に制御できます。設定すると、Tableau はユーザー認証中の実行時にアサーションを受信し、グループのメンバーシップを評価するとともに、それらのグループを基にパーミッションのあるコンテンツを評価します。ユーザーはアサーションに基づいてグループに割り当てられ、メンバーシップは、ユーザーがサインインしている間のみ有効になります。

アサーションを通じてグループ メンバーシップを動的に制御するプロセスでは、1) 設定を有効にし、2) グループ メンバーシップの要求がアサーションに含まれていることを確認する必要があります。

**注:** アサーションを通じて動的に追加されたユーザーは、Tableau Cloud ではユーザーとして表示されません。

### ステップ 1: 設定を有効にする

セキュリティ上の理由から、サイト設定がオンになっている場合にのみ、グループ メンバーシップは認証ワークフローで検証されます。

1. Tableau Cloud にサインインし、\[設定\] > \[全般\] に移動します。
2. \[グループ メンバーシップのアサーション\] ヘッダーの下で、 \[グループ アサーションを許可して、SAML、OIDC、または JWT のアサーションを通じてグループ メンバーシップを有効にする\] チェック ボックスをオンにします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/abac_assertions_setting_cloud.png)
3. 次に、該当するアサーション タイプのチェック ボックスをオンにして有効にします。

サイト設定の詳細については、[グループ メンバーシップのアサーション](https://help.tableau.com/current/online/ja-jp/sites_add.htm#assertions)を参照してください。

### ステップ 2: グループ メンバーシップの要求がアサーションに含まれていることを確認する

グループ メンバーシップを指定するには、OIDC、SAML、または JWT アサーション (Tableau 接続済みアプリまたは統合アクセス トークンを使用) にそれぞれ 2 つのカスタム グループ メンバーシップの要求を含める必要があります。2 つのカスタム グループ メンバーシップの要求は次のとおりです。

- グループ: `https://tableau.com/groups`
- グループ名。これらの名前は、Tableau Cloud のローカル グループ名と正確に一致している必要があります。

**注:** グループ セットはアサートできません。

アサーションの例については、次のいずれかのセクションを参照してください。

- [OIDC クレームの動的グループ メンバーシップ](https://help.tableau.com/current/online/ja-jp/openid_auth.htm#assertions)
- [SAML アサーションを使用した動的グループ メンバーシップ](https://help.tableau.com/current/online/ja-jp/saml_online_requ.htm#assertions)
- 接続済みアプリ - 直接信頼: [JWT の例](https://help.tableau.com/current/online/ja-jp/connected_apps_direct.htm#example)
- 接続済みアプリ - OAuth 2.0 信頼: [ステップ 1: 始める前に](https://help.tableau.com/current/online/ja-jp/connected_apps_eas.htm#jwt)