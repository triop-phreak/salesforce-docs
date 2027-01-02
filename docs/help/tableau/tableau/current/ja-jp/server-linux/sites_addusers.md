---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6746b97605e76ac95fa4eb5b4a46bd457c6a2f152a598ace83acc224aa932e85
title: サイトへのユーザーの追加
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/sites_addusers.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 470907e91114a84d9d9a0f69dec00e847ec9d4638ea42e94810a59fdef618eef
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[メイン コンテンツに進む](#main-content)

# サイトへのユーザーの追加

Tableau Server にアクセスする必要がある人は、その目的が参照、パブリッシュ、コンテンツの編集、サイトの管理のいずれであっても、ユーザーとして追加される必要があります。管理者はユーザーを追加する以下のオプションを使用できます。

- この記事で後述されているとおり、ローカルのユーザー アカウントまたは Active Directory のユーザー アカウントを追加します。
    
    Active Directory グループをインポートしてユーザーを追加することもできます。[Active Directory 経由でのグループの作成](https://help.tableau.com/current/server-linux/ja-jp/groups_create_ad.htm)を参照してください。
    
    Tableau Server on Linux の場合は、すべての外部ディレクトリ通信が LDAP アイデンティティ ストアによって構成され管理されます。ユーザーとグループの同期のコンテキストでは、LDAP アイデンティティ ストアが構成された Tableau Server は Active Directory と同等です。Tableau Server の Active Directory 同期機能は、適切に構成された LDAP ディレクトリ ソリューションとシームレスに連動します。
- [CSV インポート ファイルのガイドライン](https://help.tableau.com/current/server-linux/ja-jp/csvguidelines.htm)を使用して作成する CSV ファイルから[ユーザーのインポート](https://help.tableau.com/current/server-linux/ja-jp/users_import.htm)。

## ユーザー管理へのサイト管理者アクセス

既定ではサイト管理者はサイト上のユーザーの追加と削除を行うことができます。サーバー管理者はサイトの \[設定\] ページで、その権限を取り消し、サーバー管理者のみがサイトのユーザーの管理を行えるようにできます。

> [!TIP]
> 
> **ヒント**: 管理者プロファイルを使用すると、管理者以外のユーザーは、コンテンツへのアクセスを増やすことなく、ユーザーとグループの管理に関する特定の機能を使用できます。

サイト管理者がそのユーザーがメンバーとなっているすべてのサイトに対するアクセス権を持っている場合のみ、既存のローカル ユーザー アカウントを編集できます。たとえば、User1 がサイト A とサイト B のメンバーなら、サイト B のみを管理する管理者は、User1 のフル ネームを変更することもパスワードをリセットすることもできません。

**注:** ローカル認証を使用する際に、サイト管理者がユーザーを追加または削除できれば、ユーザー名が Tableau Server のサイトでユーザーとして構成されているかどうかがわかります。

## ローカル ユーザーをサイトに追加する

1. Tableau Server に管理者としてサインインし、該当する場合にはサイトを選択します。
2. \[ユーザー\] を選択します。\[ユーザー\] ページで、\[ユーザーの追加\]、\[新しいユーザーの作成\] の順にクリックします。
    
    ![新しいユーザーを追加したり、CSV ファイルからユーザーをインポートしたりするためのオプションを含むダイアログ ボックス。](/tableau/current/ja-jp/server-linux/ja-jp/Img/users1_local.png)
3. ユーザー名を入力します。ローカル認証を使用する場合、電子メール アドレスをユーザー名として使用するのがユーザー名の競合を避けるための最適な方法です (たとえば、_lrodriguez_ ではなく _lrodriguez@example.com_)。
    
    ![新しいユーザー アカウントの作成フォーム。](/tableau/current/ja-jp/server-linux/ja-jp/Img/users2_local.png)
    
    ユーザー名は大文字と小文字を区別しません。ユーザー名で許可されていない文字はセミコロン (;) とコロン (:) です。
    
    次のフィールドにも情報を入力します:
    
    - 表示名 - ユーザーの表示名を入力します (_Laura Rodriguez_ など)。
    - パスワード - ユーザーのパスワードを入力します。
    - パスワードの確認 - パスワードを再入力します。
    - メール - これは任意です。ユーザー プロフィール設定から後で追加できます。
4. サイト ロールを選択します。
    
    サイト ロールの定義については、[ユーザーのサイト ロールの設定](https://help.tableau.com/current/server-linux/ja-jp/users_site_roles.htm)を参照してください。
5. \[ユーザーの作成\] をクリックします。

## Active Directory ユーザーをサイトに追加する

ユーザーをサイトに追加する前に、[外部 ID ストアを使用した展開におけるユーザー管理](https://help.tableau.com/current/server-linux/ja-jp/users_manage_ad.htm)を見直し、複数のドメイン、ドメイン命名、NetBIOS、Active Directory ユーザー名の形式が Tableau ユーザー管理にどのように影響するかについて理解してください。

1. サイトで、\[ユーザー\]、\[ユーザーの追加\]、\[Active Directory ユーザー\] を順にクリックします。
    
    ![サイトにユーザーを追加する方法を選択するダイアログ ボックス。](/tableau/current/ja-jp/server-linux/ja-jp/Img/users_site_add_AD.png)
2. 1 つまたは複数のユーザー名を入力します(セミコロンで区切る)。
    
    たとえば、「_tdavis; jjohnson; hwilson_」のように入力します。
    
    サーバーを実行している同じ Active Directory ドメインのユーザーを追加する場合は、ドメインなしで AD ユーザー名を入力するだけです。サーバーのドメインが使用されます。
    
    **注**: このフィールドにはユーザーのフル ネームを入力しないでください。インポート プロセスでエラーの原因となる可能性があります。
3. サイト ロールを選択します。
    
    サイト ロールの定義については、[ユーザーのサイト ロールの設定](https://help.tableau.com/current/server-linux/ja-jp/users_site_roles.htm)を参照してください。
4. \[ユーザーのインポート\] をクリックします。

## ローカル ユーザーの削除

1. 管理者として Tableau Server にサインインし、サイトを選択して \[ユーザー\] ページを開きます。
2. ユーザー名の横にあるチェック ボックスを選択して、\[アクション\] メニューから、\[削除\] を選択します。
    
    ユーザーが現在のサイトのみのメンバーであり、コンテンツを所有していない場合、ユーザーはサーバーから削除されます。
    
    現在のサイトから削除するユーザーが、サーバー上の他のサイトのメンバーである場合、それらのサイトでのステータスに変更はありません。

## 関連情報

- サイトに所属させることなく[Tableau Server へのユーザーの追加](https://help.tableau.com/current/server-linux/ja-jp/users_add.htm)することもできます。
- Tableau Server を 2018.1 以前のバージョンからバージョン 2018.1 以降にアップグレードし、ユーザーベースのライセンスを認証しない場合、2018.1 サーバー バージョンでViewer (ビューアー) サイト ロールを割り当てられたユーザーには影響が及びます。
    
    詳細については、[ライセンス発行の概要](https://help.tableau.com/current/server-linux/ja-jp/license_server_overview.htm#User-based)の「ユーザーベースのライセンス」および[ユーザーのサイト ロールの設定](https://help.tableau.com/current/server-linux/ja-jp/users_site_roles.htm)を参照してください。