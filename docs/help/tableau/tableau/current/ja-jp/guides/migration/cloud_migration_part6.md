---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d2c433cfcec3b5086468c2261651c1b3736301f8560fcbc1ff7c21a21c036f9
title: Tableau Cloud への残りのユーザーの追加
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/guides/migration/cloud_migration_part6.md
canonical_url: https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part6.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a246a69d052b7b338315058a6a881e9b34a096cfd33aa15d32c063a477a1e82d
description: これは、Tableau Cloud 手動移行ガイドです。このガイドでは、ユーザーが 100 人未満の Tableau Server 展開を、手動で Tableau Cloud に移行する方法について説明します。
---
[メイン コンテンツに進む](#main-content)

# Tableau Cloud への残りのユーザーの追加

これは、[Tableau Cloud 手動移行ガイド](https://help.tableau.com/current/guides/migration/ja-jp/emg_intro.htm)です。このガイドでは、ユーザーが 100 人未満の Tableau Server 展開を、手動で Tableau Cloud に移行する方法について説明します。

すべてのコンテンツを移行し、プロジェクト、グループ、パーミッションを設定したので、残りの (またはすべての) ユーザーを追加できます。

このトピックでは、サイト にユーザーを追加する方法について説明します。クラウド管理者は Tableau Cloud Manager を使用すると、複数のサイトにわたってユーザーを追加または削除し、サイト ロールを変更できます。詳細については、[「Tableau Cloud Manager でのユーザーの管理」](https://help.tableau.com/current/online/ja-jp/cloud_manager_users.htm)を参照してください。

## ユーザーの追加

ユーザーを追加すると、すぐにコンテンツにアクセスできるようになります。ユーザーを追加する前に、「[移行済みユーザーのパーミッションとコンテンツ アクセスの設定](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part5.htm)」の手順に従ってください。

Tableau Cloud に移行する前に、ユーザー サイト ロールについて学習することもお勧めします。「[ユーザーのサイト ロールの設定](https://help.tableau.com/current/online/ja-jp/users_site_roles.htm)」を参照してください。

以下に示すように、ユーザーを手動で追加できます。多数のユーザーがいて、CSV ファイルを使用して一括インポートする場合は、「[ユーザーのインポート](https://help.tableau.com/current/online/ja-jp/users_import.htm)」を参照してください。

### ユーザーを手動で追加する

1. Tableau Server サイトにサインインし、**\[ユーザー\]** を選択します。
2. \[ユーザー\] ページで \[ユーザーの追加\] をクリックしてから、\[Add Users by Username (ユーザー名ごとにユーザーを追加する)\] をクリックします。
    
    ![](/tableau/current/ja-jp/guides/migration/ja-jp/Img/users_add_online.png)
3. インポートされたユーザーが Tableau Cloud にサインインするときに使用する認証方法を選択します。サイトで認証が設定されていない場合、インポートされたユーザーには MFA を使用した Tableau の認証方法が割り当てられます。
    
    **注:** ユーザーの追加後、いつでも \[ユーザー\] ページに移動して認証タイプを変更できます。
4. **\[Enter usernames (ユーザー名の入力)\]** テキスト ボックスにユーザーのユーザー名 (メール アドレス形式の) を入力します。複数のユーザーを追加する場合は、各ユーザー名をセミコロンで区切ります。
    
    たとえば、「_tdavis@example.com; jjohnson@example.com; hwilson@example.com_」のように入力します。
5. ドロップダウン リストからサイト ロールを選択して、追加するすべてのユーザーにサイト ロールを割り当てます。
    
    サイト ロールの定義については、[「ユーザーのサイト ロールの設定」](https://help.tableau.com/current/online/ja-jp/users_site_roles.htm)を参照してください。
6. \[ユーザーの追加\] をクリックします。

新しいユーザーのユーザー名が既に tableau.com のアカウントに関連付けられている場合、ユーザーはこのアカウント用の既存のメール アドレスとパスワードを使用してサインインする必要があります。

新しいユーザーのユーザー名がまだ tableau.com のアカウントに関連付けられていない場合は、そのユーザーに姓名とパスワードの登録を求めるプロンプトが表示されます。

ユーザーがそれらの値を提供するまで、Tableau Server のユーザー リストのエントリには、ピリオドが前についた電子メール アドレスが表示されます。例:

`.snguyen@example.com`

ユーザーがサインインした後、エントリがフル ネームに更新されます。例:

`Susan Nguyen`

## 移行ワークフロー

このガイドは、Tableau Cloud に移行するための段階的なプロセスに従って構成されています。

1. [移行計画](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part1.htm)
2. [Tableau Cloud サイトの作成と設定](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part2.htm)
3. [仮想接続の移行](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part2-5.htm)
4. [データ ソース、ワークブック、Prep フローの Tableau Cloud への移行](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part3.htm)
5. [Tableau Cloud の更新スケジュールの再作成](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part4.htm)
6. [移行済みユーザーのパーミッションとコンテンツ アクセスの設定](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part5.htm)
7. **現在地**: Tableau Cloud へユーザーを追加する
8. [エンドユーザーの移行チェックリスト](https://help.tableau.com/current/guides/migration/ja-jp/cloud_migration_part7.htm)