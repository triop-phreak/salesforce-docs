---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d060f90b3ba63a61d4169ac92af4aa56ced7cbe9a91449f90cc22ab55da297a4
title: サイトへのユーザーの追加
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/sites_addusers.md
canonical_url: https://help.tableau.com/current/online/ja-jp/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 41a0a045a88228389f3ec17a557ab5c95319e347f0d959d87b3213ec0bbcab81
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[メイン コンテンツに進む](#main-content)

# サイトへのユーザーの追加

Tableau Cloud にアクセスする必要がある人は、その目的が参照、パブリッシュ、コンテンツの編集、サイトの管理のいずれであっても、ユーザーとして追加される必要があります。管理者はユーザーを追加する以下のオプションを使用できます。

- ユーザーのユーザー名 (メール アドレス) を個別に入力します。
- [CSV インポート ファイルのガイドライン](https://help.tableau.com/current/online/ja-jp/csvguidelines.htm)を使用して作成する CSV ファイルから[ユーザーのインポート](https://help.tableau.com/current/online/ja-jp/users_import.htm)。

このトピックはサイト管理者を対象としており、サイト レベルでユーザーを追加する方法について説明します。Cloud 管理者が Tableau Cloud Manager にユーザーを追加する場合は、[Tableau Cloud Manager でのユーザーの管理](https://help.tableau.com/current/online/ja-jp/cloud_manager_users.htm)を参照してください。

### ユーザーの追加

1. Tableau Cloud サイトにサインインし、**\[ユーザー\]** を選択します。
2. \[ユーザー\] ページで \[ユーザーの追加\] をクリックしてから、\[Add Users by Username (ユーザー名ごとにユーザーを追加する)\] をクリックします。
    
    ![](/tableau/current/ja-jp/online/ja-jp/Img/users_add_online.png)
3. インポートされたユーザーが Tableau Cloud にサインインするときに使用する認証方法を選択します。サイトで認証が設定されていない場合、インポートされたユーザーには MFA を使用した Tableau の認証方法が割り当てられます。
    
    **注:** ユーザーの追加後、いつでも \[ユーザー\] ページに移動して認証タイプを変更できます。
4. **\[Enter usernames (ユーザー名の入力)\]** テキスト ボックスにユーザーのユーザー名 (メール アドレス形式の) を入力します。複数のユーザーを追加する場合は、各ユーザー名をセミコロンで区切ります。
    
    たとえば、「_tdavis@example.com; jjohnson@example.com; hwilson@example.com_」のように入力します。
5. ドロップダウン リストからサイト ロールを選択して、追加するすべてのユーザーにサイト ロールを割り当てます。
    
    サイト ロールの定義については、[「ユーザーのサイト ロールの設定」](https://help.tableau.com/current/online/ja-jp/users_site_roles.htm)を参照してください。
6. \[ユーザーの追加\] をクリックします。

新しいユーザーのユーザー名が既に tableau.com のアカウントに関連付けられている場合、ユーザーはこのアカウント用の既存のメール アドレスとパスワードを使用してサインインする必要があります。

新しいユーザーのユーザー名がまだ tableau.com のアカウントに関連付けられていない場合は、そのユーザーに姓名とパスワードの登録を求めるプロンプトが表示されます。

ユーザーがそれらの値を提供するまで、Tableau Cloud のユーザー リストのエントリには、ピリオドが前についた電子メール アドレスが表示されます。例:

`.snguyen@example.com`

ユーザーがサインインした後、エントリがフル ネームに更新されます。例:

`Susan Nguyen`