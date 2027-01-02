---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6bce9504ccb63b990fcd078f95bfbc0700157630263426467e53baa86825a908
title: クレジット消費量の表示
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/tableau/tableau_gai_usage_view.md
canonical_url: https://help.tableau.com/current/tableau/ja-jp/tableau_gai_usage_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e015f29d24fb3029e7ee4a72193536a9fb59535bc52042c73a8fbb5859a5b51
description: How to view Einstein AI credit consumption in Tableau Cloud using Digital Wallet and Data 360.
products:
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# クレジット消費量の表示

> [!WARNING]
> 
> 2025 年 10 月 14 日以降、「Data Cloud」は「Data 360」というブランド名に変わりました。この変更の途上では、アプリケーションやドキュメントに「Data Cloud」と表示されることがあります。名前は新しいですが、機能と内容は変更されていません。

**注**: 2025 年 10 月以降、Tableau の AI では、AI の使用時に Einstein Request クレジットが消費されなくなります。Data 360 サービスなどの他のサービスでは、引き続き他のタイプのクレジットが消費される可能性があります。詳細は、「[Einstein リクエストと Flex クレジットのレート カードの更新に関する FAQ](https://help.salesforce.com/s/articleView?id=005197697&type=1)」(英語) を参照してください。

Tableau で生成 AI 機能を使用する場合、Einstein のデータ収集および保存 (監査証跡とも呼ばれます) 機能を使用していると、Data 360 クレジットが消費される可能性があります。この機能の詳細については、Salesforce ヘルプの「[生成 AI 監査およびフィードバック データ](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5)」を参照してください。

使用状況を追跡するには、次のオプションを使用できます。

**Salesforce Data 360 の場合** :

- Digital Wallet を使用して、消費された Data 360 クレジットの合計数と残りのリクエスト数を表示します。
    
    **注**: Digital Wallet に Einstein リクエストの残りの数が表示される場合があります。ただし、2025 年 10 月 6 日以降、Einstein リクエストは、Tableau の AI 機能によって消費されなくなります。
- 事前に作成済みのダッシュボードを表示して、ユーザー数、リクエスト数、毎週のトークン使用量、機能領域別のユーザー フィードバックを確認します。

**Tableau**:

- Data 360 に接続して、Digital Wallet テーブルのデータを使用してビジュアライゼーションを作成します。Tableau で Digital Wallet のデータ テーブルに接続する方法の詳細については、Salesforce ヘルプの[「Tableau で Digital Wallet のデータをクエリする」](https://help.salesforce.com/s/articleView?id=sf.wallet_query_tableau_data.htm&type=5)を参照してください。

## Digital Wallet でクレジット消費量を表示する

Digital Wallet は、Salesforce 組織向けに Data 360 で提供される無料のアカウント管理ツールです。ほぼリアルタイムのデータとツールを提供して、消費使用量を管理できるようにします。Digital Wallet のホームページでは、消費された Einstein リクエスト数と、残りの Einstein リクエスト数の概要を確認できます。詳細を掘り下げて、タイプ別、日時別の使用状況の内訳を表示することもできます。Digital Wallet の詳細については、Salesforce ヘルプの[「Digital Wallet について」](https://help.salesforce.com/s/articleView?id=sf.wallet_about.htm&type=5)を参照してください。

![Salesforce Data Cloud の Digital Wallet の概要ページ。](/tableau/current/ja-jp/tableau/ja-jp/Img/tab_gai_sf_digital_wallet_summary.png)

### パーミッション

Salesforce 組織で Digital Wallet にアクセスするには、\[消費量を表示する\] パーミッションが割り当てられている必要があります。ユーザー プロファイルが \[システム管理者\] の場合、このパーミッションは既定で有効になっており、\[Digital Wallet 消費量カード\] にアクセスして、クレジットの消費使用量を表示できます。

システム管理者は、\[消費量を表示する\] パーミッションをカスタムのパーミッション セットへ追加することができます。その後、そのパーミッション セットをさまざまなプロファイルや個々のユーザーに適用できます。カスタムのパーミッションの詳細については、 Salesforce ヘルプの[「カスタムのパーミッション」](https://help.salesforce.com/s/articleView?id=platform.custom_perms_overview.htm&type=5)を参照してください。

\[消費量を表示する\] パーミッションを \[ユーザー プロファイル\] に追加することにより、そのプロファイル タイプを持つすべてのユーザーにアクセス権を付与することもできます。Digital Wallet のパーミッションの詳細については、Salesforce ヘルプの[「Digital Wallet のパーミッション」](https://help.salesforce.com/s/articleView?id=sf.wallet_permissions.htm&type=5)を参照してください。

ユーザー プロファイルに対してこのパーミッションを有効にするには、次の手順を実行します。

1. Salesforce 組織で、右上隅にある \[設定\] ![Salesforce 設定ギア アイコン](/tableau/current/ja-jp/tableau/ja-jp/Img/tab_gai_sf_setup_icon_19x20.png) アイコンを選択します。
2. ドロップダウン メニューから \[設定\] を選択します。
    
    ![Salesforce 設定メニューのオプション。](/tableau/current/ja-jp/tableau/ja-jp/Img/tab_gai_data_cloud_setup3.png)
3. クイック検索ボックスに「ユーザー」と入力し、検索結果から **\[プロファイル\]** を選択します。
    
    ![プロファイル オプションが表示されている Salesforce のユーザーの設定メニュー。](/tableau/current/ja-jp/tableau/ja-jp/Img/tab_gai_sf_setup_user_profile_menu.png)
4. \[プロファイル\] ページで、\[消費量を表示する\] パーミッションを付与するユーザー種別の \[プロファイル名\] を選択します。\[プロファイル名\] をクリックし、そのプロファイルを持つすべてのユーザーに対するパーミッションを開いて編集します。
    
    ![Salesforce のユーザー プロファイル ページ。](/tableau/current/ja-jp/tableau/ja-jp/Img/tab_gai_sf_setup_profiles.png)
5. ユーザーの \[プロファイル\] ページで \[システム\] セクションまで下にスクロールし、\[システム パーミッション\] を選択します。
    
    ![Salesforce ユーザー プロファイル設定ページ。](/tableau/current/ja-jp/tableau/ja-jp/Img/tab_gai_sf_setup_sys_permissions.png)
6. \[システム パーミッション\] ページで \[編集\] をクリックします。
    
    ![Salesforce システム パーミッションの編集オプション。](/tableau/current/ja-jp/tableau/ja-jp/Img/tab_gai_sf_setup_user_profiles_edit_permissions.png)
7. \[消費量を表示する\] パーミッションまで下にスクロールし、\[有効\] チェックボックスを選択します。\[保存\] をクリックします。
    
    ![「消費量を表示する」システム パーミッションが有効になっていることを示す Salesforce ユーザー プロファイル ページ。](/tableau/current/ja-jp/tableau/ja-jp/Img/tab_gai_sf_set_user_permission_dw.png)

### Digital Wallet を表示する

アプリ ランチャーの \[消費量カード\] を使用すると、Salesforce 組織の Digital Wallet に移動できます。Digital Wallet へのアクセスの詳細については、Salesforce ヘルプの[「Digital Wallet へのアクセス」](https://help.salesforce.com/s/articleView?id=sf.wallet_access.htm&type=5)を参照してください。

1. Salesforce 組織の右上隅にある App Launcher をクリックします。
2. 検索ボックスに「消費量カード」と入力し、検索結果から選択します。
    
    ![検索ボックスに消費量カードが入力されている Salesforce App Launcher。](/tableau/current/ja-jp/tableau/ja-jp/Img/tab_gai_sf_view_dw.png)

## 事前に作成済みのダッシュボードで消費使用量を監視する

\[Einstein 生成 AI とフィードバックの\] ダッシュボードを使用すると、Tableau 生成 AI 機能の使用状況を監視できます。毎週のリクエスト数、ユーザー エンゲージメント、ユーザー フィードバック、トークン消費量を表示および分析できます。

このダッシュボードにアクセスして使用するには、まず Salesforce 組織で \[Einstein 生成 AI のデータ収集と保存\] を有効にする必要があります。Salesforce 組織で Einstein 生成 AI のデータ収集と保存を有効にする方法の詳細については、Salesforce ヘルプの[「Salesforce 組織の設定」](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm#configure-your-salesforce-org)と[「Einstein 生成 AI のデータ収集と保存を有効にする」](https://help.salesforce.com/s/articleView?id=sf.generative_ai_フィードバック_enable.htm&type=5)を参照してください。

**注**: ダッシュボードに結果が何も表示されない場合は、Tableau の AI サイトの設定を調べ、Salesforce 組織にサインインしていること、Tableau Cloud Web 作成、Tableau Prep、または Tableau Catalog に対して Tableau の AI が有効になっていることを確認してください。[「Tableau の AI を設定する」](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm#configure-tableau-ai)を参照してください。結果は 24 時間以内に表示されます。

![Einstein 生成 AI の監査とフィードバックのダッシュボード。](/tableau/current/ja-jp/tableau/ja-jp/Img/tab_gai_sf_einstein_feedback_dashboard2.png)

Data 360 で監査とフィードバックのダッシュボードを表示するには、次の手順を実行します。

1. Salesforce 組織で \[App Launcher\] をクリックし、検索フィールドに「Data Clould」と入力します。
    
    ![アプリの一覧を表示する Salesforce の App Launcher メニュー。](/tableau/current/ja-jp/tableau/ja-jp/Img/tab_gai_sf_data_cloud.png)
2. Data 360 で、右上のドロップダウンを選択し、一覧から \[ダッシュボード\] を選択します。
    
    ![Salesforce Data Cloud のその他のメニュー。](/tableau/current/ja-jp/tableau/ja-jp/Img/tab_gai_sf_data_cloud_more_menu.png)
3. ダッシュボードで、左側のペインの \[フォルダー\] で \[すべてのフォルダー\] をクリックします。
    
    - 検索ボックスに「Einstein」と入力します。
    - \[Einstein 生成 AI の監査とフィードバック\] をクリックします。
        
        ![Einstein 生成 AI ダッシュボード フォルダーを表示している Salesforce 組織のすべてのダッシュボード フォルダー。](/tableau/current/ja-jp/tableau/ja-jp/Img/tab_gai_sf_dashboards_all_folders.png)
4. \[Einstein 生成 AI の監査とフィードバック\] フォルダーで \[Einstein 生成 AI の監査とフィードバックのデータ\] をクリックします。
    
    ![Einstein 生成 AI の監査とフィードバックのダッシュボード リンク。](/tableau/current/ja-jp/tableau/ja-jp/Img/tab_gai_sf_dashboards_Einstein_AI_dashboard.png)

ダッシュボードが開き、\[最近\] の一覧に追加されます。