---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7d7bd86835087255fe58dd4059456d44db890d1da77d5539fb850a06c4ea3255
title: Tableau Server または Online へのサインイン
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/sign_in_server.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/sign_in_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bca31853bc10821ea87b33cb5928f08de657b56ababf0e5e90c8335c6b73be93
description: Sign in to Tableau Server or Tableau Cloud from Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# Tableau Desktop から Tableau Server または Tableau Cloud へのサインイン

Tableau Server または Tableau Cloud のコンテンツにアクセスするには、サインインする必要があります。

**注：** Tableau Desktop Free Edition を使用して Tableau Server や Tableau Cloud にサインインすることはできません。無償版の詳細については、[Tableau Desktop Public Edition、Free Edition、Professional Edition の機能比較](https://help.tableau.com/current/pro/desktop/ja-jp/desktop_comparison.htm "Desktop エディションに関するヘルプ トピックへのリンク")を参照してください。

## Tableau Desktop からのサインイン

> [!TIP]
> 
> **ヒント**: **\[サーバー\]** メニューは、Tableau Cloud と Tableau Server の両方に適用されます。

### Tableau Desktop から Tableau Cloud へのサインイン

1. Tableau Desktop で、**\[サーバー\]** > **\[サインイン\]** を選択します。左下隅の **\[Tableau Cloud\]** をクリックします。
    
    ![サーバー アドレス、ユーザー名、パスワードのフィールドがある Tableau Server サインイン ウィンドウ。クイック接続ドロップダウン メニューが開き、サーバー アドレスが強調表示されています。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/online_quickconnect.png)
2. サイトが Tableau 認証を使用するよう設定されている場合は、Tableau Cloud で使用するユーザー名 (メール アドレス) とパスワードを入力し、\[サインイン\] をクリックします。
    
    Tableau 認証で多要素認証 (MFA) が有効になっている場合、MFA 登録プロセス中に選択した検証方法を使用して ID を検証するように求められます。ID が検証されたら、サイトにリダイレクトされます。
    
    **注:** 
    
    - Tableau Cloud にサインインする場合、または MFA に初めて登録する場合は、[「多要素認証に登録する」](https://help.tableau.com/current/online/ja-jp/to_signin.htm#mfa_register_user)を参照してください。
    - Tableau 認証で MFA を使用するには、Tableau Desktop 2021.1 以降を実行している必要があります。
    - Tableau Desktop から Tableau Cloud Manager (TCM) にサインインすることはできません。
3. 複数のサイトにアクセスできる場合、使用するものを 1 つ選択します。
    
    ![ユーザー名、サイト選択用のドロップダウン メニュー、サインイン ボタンを含む Tableau Cloud サインイン ページ。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/online_signin.png)

### Tableau Desktop から Tableau Server へのサインイン

1. Tableau Desktop で、\[サーバー\] > \[サインイン\] を選択します。Tableau Server の名前またはアドレスを入力し、\[接続\] をクリックします。
    
    ![サーバー アドレス フィールド、接続ボタン、キャンセル ボタンを備えた Tableau Server サインイン ウィンドウ](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/desktopserversignin.png)
2. 以下のいずれかを実行します。どれを実行するかは、Tableau Server が[アイデンティティ プール](https://help.tableau.com/current/server-linux/ja-jp/identity_pools.htm)用に構成されているかどうかによって異なります。
    
    - ユーザー名とパスワードを入力し、\[サインイン\] をクリックします複数のサイトにアクセスできる場合、使用するものを 1 つ選択します。サイトの名前を入力して検索することもできます。
        
        ![ユーザー名とパスワードのフィールドがある Tableau サインイン画面。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/idpools_no_landing_page.png)
    - Tableau Server のランディング ページで、適切なサインイン オプションを選択して、ユーザー名とパスワードを入力し、\[サインイン\] をクリックします。
        
        ![一般的な契約会社とコンサルタントがサインインするための個別のオプションを備えた Tableau サインイン ランディング ページ。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/idpools_landing_page.png)

## Tableau Desktop が Tableau Cloud または Tableau Server に接続された状態を自動的に保持する

Tableau Cloud または Tableau Server に接続する場合、サインアウトしない限り、セッション間を移動しても Tableau Desktop はサインインを維持します。次に Tableau Desktop を起動したときに、直近の接続へ自動的にサインインします。利用可能な他のサーバーやサイト接続に簡単に切り替えできます。

サインインしているサーバーとサイト、およびどの役割でサインインしているかは 2 か所で確認できます。

- **\[サーバー\]** メニューには、サインインしているサーバーとサイトが表示されます。\[Sign out (username) (サインアウト (ユーザー名))\] には、サインインしているユーザーが表示されます。
    
    ![ワークブックを開く、データをパブリッシュする、サインアウトするなどのオプションを表示する Tableau Server メニュー。メニューにはユーザーの現在のログイン ステータスも表示されています。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/qs_connecteddesktop_2.png)
- ステータス バーにもこの情報が表示されます。ユーザー名にカーソルを合わせると、現在のサーバーとサイトが表示されます。

### サーバーの切り替えとサイトの切り替え

サーバーを切り替えるには、\[サーバー\] メニューで \[別のサーバーへのサインイン\] をクリックしてから、サーバー名とサインイン認証資格情報を入力します。

複数のサイトにアクセスできる場合、\[サーバー\] メニューで \[別のサイトへのサインイン\] をクリックします。このオプションは、Tableau Server サイトでのみ使用できます。

![ウィンドウには Tableau サーバーにサインインしたユーザーが表示され、別のサーバーにサインインするかサインアウトするかのオプションが提供されています。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/qs_connecteddesktop_3.png)

### サインアウトまたは保存済みのすべての接続をクリアする

サーバーおよびサイトにサインインすると、Tableau Desktop は認証資格情報をセキュア トークンに保存し、接続を記憶します。このトークンを使用すると、サインインしなくてもサーバーに直接アクセスできます。

\[サーバー\] > \[サインアウト\] をクリックして現在の接続のサインイン認証資格情報をクリアします。既存のサーバー接続をすべて削除するには、\[ヘルプ\] > \[設定とパフォーマンス\] > \[保存済みサインインをクリア\] を選択します。

![保存されたサーバー サインインをクリアし、自動製品更新を無効にするための選択肢を表示するメニュー。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/qs_connecteddesktop_4.png)

サーバー サインインを今後保存しない場合、Tableau Server 管理者は、接続されているクライアントを許可しないようサーバー設定を変更できます。この設定は、Tableau Mobile など他の Tableau クライアントにも影響します。詳細については、Tableau Server ヘルプの[「接続されたデバイスの認証」](https://help.tableau.com/current/server/ja-jp/help.htm#devices_connected_credentials.htm)を参照してください。

### トラブルシューティング

#### エラー: サーバーの証明書が信頼されていません

Tableau 認証資格情報 (TableauID) を使用して、Tableau Desktop から Tableau Cloud にサインインすると、次のエラーが発生する場合があります。

「_サーバーの証明書が信頼されていません。_」

この問題は、ローカル ネットワークが必要な Tableau Cloud ドメインへのアクセスを許可するように構成されていない場合に発生することがあります。この問題を解決するには、サイト管理者に連絡して、Tableau Cloud へのブラウザー アクセスに必要なドメインが許可されるようネットワークネットワークを構成してください。必要なドメインの完全なリストについては、Tableau Desktop および Tableau Prep 導入ガイドの[「必要なアドレス、プロキシ、ポート」](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_proxy.htm)を参照してください。

## Tableau Desktop からのユーザー アカウントの切り替え (Kerberos 認証のみ)

組織が Tableau Desktop で Kerberos 認証を使用していて、それがうまくいかない場合、ユーザー名とパスワードの入力を求めるプロンプトが表示されます。テスト目的で他のユーザーとしてサインインするには、以下のステップを行います。

1. \[サーバー\] メニューで、\[ユーザーの切り替え\] を選択します。
    
    ![\[ユーザーの切り替え\] オプションが強調表示された Tableau Server メニュー。](Img/examples_tableauserver5.png)
2. \[Tableau Server サインイン\] ダイアログ ボックスに、新しいユーザー名とパスワードを入力します。

通常の認証資格情報で後ほどサインインするには、\[サーバー\] > **\[本人に切り替え\]** を選択します。

![\[自分に切り替え\] オプションが強調表示された Tableau Server メニュー。](Img/examples_tableauserver4.png)

## Tableau Cloud または Tableau Server に直接サインインする

ブラウザーから Tableau Cloud または Tableau Server サイトにアクセスする方法は、組織の設定によって異なります。サイトまたはサーバーの URL (online.tableau.com や https://mytableauserver など) に移動する必要がある場合もあれば、シングル サインオン サービスを使用している場合もあります。

### ブラウザーでの別のユーザー アカウントによるサインイン

間違ったアカウントにサインインした場合、別のアカウントに切り替えることができます。

1. ページの右上にあるユーザー メニューの \[サインアウト\] をクリックします。
    
    ![サインアウトのオプション](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/useracct_menus.png)
    
    **注:** Tableau Server ユーザー メニューに Sign Out コマンドが表示されない場合、組織の外部アイデンティティ プロバイダー (IdP) によって提供されたサインアウト インターフェイスを使用する必要があります。詳細については、管理者にお問い合わせください。
2. ユーザー名とパスワードを入力し、\[サインイン\] をクリックします
    
    ![Tableau ログイン画面。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/sign_in.png)

### ブラウザーでの特定サイトへのサインイン (Tableau Server のみ)

複数のサイトのメンバーである場合、サーバーへのサインイン時にサイトを 1 つ選択するように要求されます。表示されるサイト名をクリックするか、サイトのリストから一致する名前を選択します。

![Tableau サイトの検索。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/site_login_1.png)

現在のサイトの名前は、サイト ピッカーに表示されます。

![サイト メニューに表示されるサイト名](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/site_menu_user_ex.png)