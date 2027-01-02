---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 01aa6c22823bc4b180ae4117268dbccfc1c00b65ec5062d9fc4d57185755ceed
title: Salesforce を使用した SAML の構成
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/saml_config_salesforce.md
canonical_url: https://help.tableau.com/current/online/ja-jp/saml_config_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba343a78411f316f0fb7448cc7959618e733d0b11ace187b2c3ded1d33ed0fa1
description: Configure Salesforce as a SAML identity provider for Tableau Cloud or TCM.
---
[メイン コンテンツに進む](#main-content)

# Salesforce を使用した SAML の構成

Salesforce を SAML の ID プロバイダー (IdP) として構成している場合は、Salesforce ドキュメントとともにこのトピックの情報を使用して、Tableau Cloud または Tableau Cloud Manager (TCM) をシングル サインオン アプリケーションに追加します。

**注:** 

- これらのステップは Salesforce のアプリケーションを反映したものであり、通知なしに変更されることがあります。ここで説明するステップ Salesforceで表示される画面と一致しない場合、一般的な [SAML の構成手順](https://help.tableau.com/current/online/ja-jp/saml_config_site.htm#SAML)、、および Salesforce ドキュメントを使用することができます。
- 2022 年 2 月以降、Salesforce の多要素認証 (MFA) が Tableau Cloud および Salesforce の要件になります。
- IdP での設定手順は、Tableau Cloud または TCM で表示される順序とは異なる場合があります。

## ステップ 1: Tableau Cloud または TCM で SAML を設定する

Salesforce アプリケーションを構成するには、Tableau Cloud または TCM の SAML 設定の情報を使用する必要があります。

1. サイト管理者として Tableau Cloud サイトにサインインし、\[サイト\] > \[認証\] を選択します。
2. \[認証\] タブで \[新しい設定\] ボタンをクリックし、\[認証\] ドロップダウンから \[SAML\] を選択して、設定の名前を入力します。
    
    ![Tableau Cloud サイトの認証設定ページ - \[新しい構成\] のスクリーンショット](Img/saml_config_site3.png)
    
    **注:** 2025 年 1 月 (Tableau 2024.3) より前に作成された構成の名前は変更できません。

あるいは、TCM で次の操作を行います。

1. Cloud 管理者として TCM にサインインし、\[設定\]、\[認証\] の順に選択します。
2. \[その他の認証方式を有効化する\] のチェックボックスを選択し、\[認証\] のドロップダウンから \[SAML\] を選択します。
3. \[設定 (必須)\] のドロップダウン矢印をクリックします。

## ステップ2: IdP で「Tableau Cloud アプリケーション」を構成する

サービスプロバイダーを Salesforce 組織と統合するには、SAML 2.0 を実装した外部クライアント アプリケーションを使用します。詳細については、Salesforce ヘルプの「[外部クライアント アプリケーションの SAML 2.0 設定とポリシーの構成](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_saml.htm&type=5)」を参照してください。

あるいは、Salesforce 接続アプリケーションがまだ使用可能な場合は、「[Salesforce から Tableau Cloud への SSO の設定](https://help.salesforce.com/articleView?id=identity_provider_examples_tableau_online.htm&type=5)」(非推奨) で説明されている手順に従うこともできます。

## ステップ 3: SAML が有効になっている Tableau Cloud サイトまたは TCM にユーザーを追加する

1. Salesforce 構成ステップを完了したら、Tableau Cloud サイトまたは TCM に戻ります。
2. 既存の Tableau Cloud または TCM のユーザーを選択して、\[Salesforce アプリケーション プロフィールの割り当て\] ページで割り当てたユーザーを Tableau Cloud または TCM に追加するか、SAML を承認する新規ユーザーを追加して、SAML 構成を完了します。
    
    ユーザーを追加またはインポートするとき、その認証タイプも指定します。ユーザーの認証タイプは、ユーザ―の追加後にいつでも \[ユーザー\] ページで変更できます。詳細については、次のいずれかを参照してください。
    
    - Tableau Cloud のトピック[サイトへのユーザーの追加](https://help.tableau.com/current/online/ja-jp/sites_addusers.htm)または[ユーザーのインポート](https://help.tableau.com/current/online/ja-jp/users_import.htm)
    - TCM のトピック[Tableau Cloud Manager でのユーザーの管理](https://help.tableau.com/current/online/ja-jp/cloud_manager_users.htm)