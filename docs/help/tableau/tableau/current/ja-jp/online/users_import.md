---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6052a80f71f0a708747f0f01d5b974c0c7373e10611765d71d5e4f3555d9be49
title: ユーザーのインポート
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/users_import.md
canonical_url: https://help.tableau.com/current/online/ja-jp/users_import.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31d7ee917840bae7bbe7413f7017be9454a5d0d7e9b6825cee0ecd92074e9da4
description: Import users to a Tableau Cloud site from a CSV file.
---
[メイン コンテンツに進む](#main-content)

# ユーザーのインポート

ユーザー情報を含む CSV ファイルを作成し、そのファイルをインポートすることによって、サイトへのユーザーの追加プロセスを自動化することができます。CSV ファイルをインポートする場合、ユーザーの認証タイプも指定します。

このトピックはサイト管理者を対象としており、特定のサイトにユーザーをインポートする方法について説明します。Cloud 管理者として Tableau Cloud Manager を使用し、テナント レベルでユーザーをインポートする方法については、[Tableau Cloud Manager でのユーザーの管理](https://help.tableau.com/current/online/ja-jp/cloud_manager_users.htm)を参照してください。

**注:** このトピックでは、既に CSV ファイルが作成済みであることを前提として、インポートの手順を説明します。まだファイルを作成していない場合は、[CSV インポート ファイルのガイドライン](https://help.tableau.com/current/online/ja-jp/csvguidelines.htm)でファイルの書式の要件とインポート オプションの一覧を参照してください。

## CSV ファイルからのユーザーの追加

1. Tableau Cloud サイトにサインインし、**\[ユーザー\]** を選択します。
2. \[ユーザーの追加\] をクリックしてから、\[ファイルからユーザーをインポート\] をクリックします。
    
    ![サイト管理者は、電子メールでユーザーを追加したり、ファイルからインポートしたりできます。](/tableau/current/ja-jp/online/ja-jp/Img/users_add_online.png)
    
    \[ユーザーのインポート\] ダイアログ ボックスのオプションは、サイトへのユーザーのサインイン方法によって変わります。
3. サイトで認証設定をまだ作成または有効化していない場合は、次の手順に進んでください。
    
    サイトで認証設定を作成または有効化している場合は、新しいユーザーの認証方式を選択できます。
    
    - Google、OIDC、SAML、または Salesforce の認証を作成して有効にし、インポートしたユーザーを外部 ID プロバイダー (IdP) を介して Tableau Cloud にサインインさせたい場合は、認証方式を選択します。
    - それらのユーザーに既定のユーザー名 (メール アドレス) とパスワードによる認証を利用できるようにするには、\[MFA を使用した Tableau\] を選択します。
4. \[ファイル名\] で \[参照\] をクリックし、CSV ファイルに移動して、**\[開く\]** をクリックします。
5. 個々のアカウントの内容を見るには、\[詳細を表示する\] を選択します。
    
    先へ進むには、\[ユーザーのインポート\] をクリックし、最後のダイアログ ボックスで \[終了\] をクリックします。
    
    ユーザーが既に Tableau Cloud サイトに存在し、インポート ファイルによりユーザーで異なるサイト ロールが定義されている場合、新しいサイト ロールの制限が現在のサイト ロールより厳しい場合でも、CSV ファイルの定義に従って新しいサイト ロールになります。これには既存のサイト管理者が含まれます。