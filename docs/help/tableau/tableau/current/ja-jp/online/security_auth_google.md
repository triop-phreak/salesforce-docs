---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b6456ce6675ae439c39823d1f5ed1a433bb0dc997cb9ec52ba4939f1f22556e
title: Google 認証
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/security_auth_google.md
canonical_url: https://help.tableau.com/current/online/ja-jp/security_auth_google.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7da16ce15252295a513356e000ddeaff735156c3a787d625f41ec92a1ce8cfa9
description: Enable Google accounts for single sign-on to Tableau Cloud using OpenID Connect.
---
[メイン コンテンツに進む](#main-content)

# Google 認証

お客さまの組織で Google を使用している場合は、Tableau Cloud または TCM で Google アカウントを使用して、OpenID Connect による多要素認証 (MFA) を使用したシングル サインオン (SSO) を有効にすることができます。Tableau は、認証タイプとして Google 認証をサポートしています。Google 認証を有効にすると、ユーザーは Google サインイン ページに転送され、Google によって保存および管理されているユーザーの認証資格情報を入力するように求められます。

## 認証タイプの構成

すでにお客さまの組織で Google を使用している場合は、Tableau Cloud または TCM で認証タイプを Google に設定します。

**Tableau Cloud の場合**

1. サイト管理者として Tableau Cloud にサインインします。
2. \[設定\] > \[認証\] を選択して、\[New Configuration (新しい構成)\] ボタンをクリックし、\[認証\] ドロップダウンから \[Google\] を選択します。
    
    **注:** 利用可能なオプションのリストに Google が表示されない場合は、Google 認証がサイトですでに有効になっています。
3. 構成の名前を入力し、\[Save Changes (変更を保存)\] をクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/to_site_auth_google.png)
    
    **注:** 2025 年 1 月 (Tableau 2024.3) より前に作成された構成の名前は変更できません。
4. 新しいユーザーを追加 (または前のユーザーを更新) して、Google を構成済みの認証タイプとして使用します。
    
    - ユーザーを追加するには、「[サイトへのユーザーの追加](https://help.tableau.com/current/online/ja-jp/sites_addusers.htm)」を参照してください。
    - ユーザーの認証方法を更新するには、「[ユーザーの認証タイプの設定](https://help.tableau.com/current/online/ja-jp/users_set_auth_type.htm)」を参照してください。

**TCM の場合**

1. Cloud 管理者として TCM にサインインします。
2. \[設定\]、\[認証\] の順に選択し、\[追加の認証方法を有効にする\] チェックボックスを選択します。
3. \[認証\] のドロップダウン メニューから、\[Google\] を選択します。
4. 新しいユーザーを追加 (または前のユーザーを更新) して、Google を構成済みの認証タイプとして使用します。
    
    - ユーザーを追加するには、[Tableau Cloud Manager でのユーザーの管理](https://help.tableau.com/current/online/ja-jp/cloud_manager_users.htm) を参照してください。
    - ユーザーの認証方法を更新するには、「[ユーザーの認証タイプの設定](https://help.tableau.com/current/online/ja-jp/users_set_auth_type.htm)」を参照してください。