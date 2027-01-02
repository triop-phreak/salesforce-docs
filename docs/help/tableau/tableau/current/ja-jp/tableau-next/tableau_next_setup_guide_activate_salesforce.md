---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf565af06b86f3d9cb5a7b84f029a6b3bcdc1d33791597884157376582b2a3a8
title: "ステップ 1: Salesforce 組織を有効化する"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/tableau-next/tableau_next_setup_guide_activate_salesforce.md
canonical_url: https://help.tableau.com/current/tableau-next/ja-jp/tableau_next_setup_guide_activate_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77ff5ec5e3bb72abfae55358b57ca2cd8b55241abc91eb8096837f3f2d2c2c53
description: "Step 1 of Tableau Next setup: activate your Salesforce org."
products:
  - Tableau Next
---
[メイン コンテンツに進む](#main-content)

# ステップ 1: Salesforce 組織を有効化する

> [!WARNING]
> 
> 2025 年 10 月 14 日以降、「Data Cloud」は「Data 360」というブランド名に変わりました。この変更の途上では、アプリケーションやドキュメントに「Data Cloud」と表示されることがあります。名前は新しいですが、機能と内容は変更されていません。

**このステップを実行するユーザー**Salesforce 管理者

**このステップについて:** Tableau Next と Data Cloud には、基盤となる Salesforce 組織が必要です。組織 (org) は、ライセンス ユーザーのセットが定義されている Salesforce の展開です。組織には、すべてのデータとアプリケーションが含まれます。予測されるすべてのTableau Nextユーザーがこの Salesforce 組織に存在している必要があります。

## Salesforce 組織を有効化する

**有効化する理由:** Salesforce 組織は Salesforce クラウド プラットフォーム上にある企業固有の仮想空間であり、Salesforce のすべてのデータ、アプリ、カスタマイズが含まれています。Tableau Next、Data Cloud、Agentforce など、Salesforce 上で行われる企業のビジネス活動の一元化された安全なハブとして機能します。

有効化する方法

購入が完了すると、Salesforce 組織をまだお持ちでない場合は、Salesforce から新しい Salesforce 組織を有効化するための招待状がメールで送信されます。有効化すると、Salesforce 組織がプロビジョニングされ、Salesforce 組織ユーザーの作成が完了します。

ログイン情報メールに記載されているリンクから組織にログインします。

**詳細情報**: [Salesforce 組織を有効化する](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce)。

## Data Cloud がプロビジョニングされていることを確認する

**理由:** Data Cloud は Tableau Next の前提条件です。開発者組織以外の Salesforce 組織に Data Cloud ライセンスが追加されると、Data Cloud はすぐに自動的にプロビジョニングされます。Tableau セマンティクスは Data Cloud のお客様が利用でき、その機能は Data Cloud と Tableau Next の両方で使用できます。

確認する方法

1. Salesforce ページの上部で、歯車アイコン ![歯車アイコン](/tableau/current/ja-jp/tableau-next/ja-jp/Img/sf_setup_gear.png) を選択し、\[Setup (設定)\] を選択します。
2. クイック検索ボックスに「Data Cloud」と入力し、\[Data Cloud Setup (Data Cloud の設定)\] を見つけます。
3. そのオプションが表示されたら、Data Cloud と Tableau セマンティクがあります。

**注:** 開発者組織は、\[Data Cloud Setup (Data Cloud の設定)\] で \[Get Started (使い始める)\] を選択して、Data Cloud を手動で有効にする必要があります。詳細については、「[Data Cloud を有効化する](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)」を参照してください。

## Salesforce 組織でユーザーを追加する

**理由:** 自分以外のユーザーを Tableau Next に追加する必要がある場合は、それらのユーザーを Salesforce 組織に追加する必要があります。Data Cloud および Tableau Next へのアクセス権をユーザーに付与する前に、それらのユーザーが Salesforce に既に存在している必要があります。このステップでは、組織にユーザを追加するだけです。Tableau Next と Data Cloud の権限セットについては、ステップ 3 で説明します。

追加する方法

ユーザーを Salesforce 組織に追加するには、次の手順に従います。

1. \[設定\] の \[クイック検索\] ボックスに、「ユーザー」と入力して選択します。
2. \[New User (新規ユーザー)\] を選択して 1 人のユーザーを追加するか、\[Add Multiple Users (複数のユーザーの追加)\] を選択します。
3. 作成するユーザーに関連付けるユーザー ライセンスとプロファイルを選択します。Tableau Next ユーザーには、少なくとも Identity ユーザー ライセンスが必要ですが、該当する場合は別のライセンスも使用できます。
    
    ![Salesforce で新しいユーザーを作成するための \[Setup (設定)\] ページ。いくつかのフィールドがあり、\[User License (ユーザー ライセンス)\] フィールドが強調表示されています。](Img/tabnext_setup_lic.png)
4. \[Generate passwords and notify users via email (パスワードを生成してユーザーにメールで通知する)\] を選択して、各ユーザーにログイン名と一時的なパスワードを送信します。
5. 作業内容を保存します。

Salesforce ユーザーの追加に関する詳細については、「[ユーザーを追加するためのガイドライン](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5)」、「[1 人のユーザーの追加](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5)」、および「[複数のユーザーの追加](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5)」を参照してください。

## ユーザーへの Data Cloud アーキテクト権限と Tableau Next 管理者権限の割り当て

**割り当てる理由:** Data Cloud アーキテクトは、Data Cloud を有効にして構成することができます。アーキテクトは、Salesforce 管理者と同じユーザーであっても、別のユーザーであってもかまいません。Salesforce 管理者 (システム管理者プロファイルを持つ) の場合、Data Cloud 標準権限セットの必要なしに、Data Cloud 設定にアクセスできます。Tableau Next管理者は、Tableau Nextを有効にして構成できます。Tableau Next 管理者は、Data Cloud アーキテクトと同じユーザー (推奨)、Salesforce 管理者、または別のユーザーにすることができます。

割り当てる方法

1. Data Cloud と Tableau Next の設定とユーザー権限の割り当てを行うユーザーに対して、Data Cloud アーキテクト権限と Tableau Next 管理者権限を付与します。
2. \[設定\] で、\[クイック検索\] ボックスに「ユーザー」と入力して選択します。

![\[Users (ユーザー)\] オプションが強調表示された \[Setup (設定)\] ペイン。](Img/tabnext_setup_users.png)

4. 新しいユーザーを追加するか、既存のユーザーを編集します。
5. ユーザーを選択し、\[権限セットの割り当て\] をクリックします。
6. \[割り当ての編集\] をクリックします。  
    ![\[Edit Assignments (割り当ての編集)\] ボタンが強調表示された \[Permission Set Assignments (権限セットの割り当て)\] タブ。](Img/tabnext_setup_editassign.png)
7. \[Data Cloud アーキテクト\] 権限セットを選択し、\[追加\] をクリックします。
8. \[Tableau Next　管理者\] 権限セットを選択し、\[追加\] をクリックします。  
    ![2 つのリストがあるウィンドウ。左側には利用可能な権限セットが、右側には有効な権限セットがあります。右側が強調表示されており、\[Data Cloud Architect (Data Cloud アーキテクト)\] と \[Tableau Next Admin (Tableau Next 管理者)\] の権限セットが含まれています。](Img/tabnext_setup_permset.png)
9. 変更内容を保存します。

Tableau Next で利用可能な権限セットの詳細については、「[Tableau Next の権限セットとライセンス](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm)」と「[ユーザーへの Tableau Next の権限セットの割り当て](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5)」を参照してください。Data Cloud アーキテクト権限の詳細については、「[Data Cloud 標準権限セット](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)」を参照してください。

## これで完了です。

おめでとうございます! これで、Data Cloud と Tableau セマンティクスを備えた作業用の Salesforce 組織と、Tableau Next の管理者が用意できました。次のステップに進み、Data Cloud を構成して、Tableau Next を有効にします。

「[ステップ 2: Data Cloud を構成して Tableau Next を有効にする](https://help.tableau.com/current/tableau-next/ja-jp/tableau_next_setup_guide_configure_data_cloud.htm)_」に進みます_

## リソース

- [Salesforce を購入する場合の考慮事項](https://help.salesforce.com/s/articleView?id=xcloud.overview_when_you_buy.htm&type=5)
- [ライセンスの概要](https://help.salesforce.com/s/articleView?id=platform.users_licenses_overview.htm&type=5)
- [ユーザーの表示と管理](https://help.salesforce.com/s/articleView?id=platform.admin_users.htm)
- [Data Cloud 標準権限セット](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [ユーザーを追加するためのガイドライン](https://help.salesforce.com/s/articleView?id=platform.users_adding_guidelines.htm&type=5)、[1 人のユーザーの追加](https://help.salesforce.com/s/articleView?id=platform.adding_new_users.htm&type=5)、[複数のユーザーの追加](https://help.salesforce.com/s/articleView?id=platform.users_adding_multiple.htm&type=5)
- [Data Cloud を有効化する](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&type=5)
- [Salesforce 組織を有効化する](https://help.tableau.com/current/online/ja-jp/setup_tabAI_site_setting.htm#set-up-einstein-generative-ai-in-salesforce)