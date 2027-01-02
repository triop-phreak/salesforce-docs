---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c13dda5cdaf17d2b106d14203bea7098a1a95253ac05f8dadbcd580f5c993457
title: 管理者アカウントの追加
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/startup.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/startup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d846f5068a8fd775aaceec210f54ddfc8987a5ce3fcb3c48778dc101306f863
description: Add the initial administrator account to activate Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# 管理者アカウントの追加

Tableau Server のライセンス認証の最終ステップは、初期管理者アカウントの追加です。管理者には、ユーザー、グループ、プロジェクトの管理機能など、サーバーに対するすべてのアクセス権が与えられます。

初期管理ユーザーを作成する場合は、サーバーが実行中になっている必要があります。

Tableau Server のアイデンティティ ストアを構成して LDAP または Active Directory を使用している場合は、指定した初期管理ユーザーをディレクトリのアカウントにする必要があります。通常、初期管理ユーザーは、`tsm` の実行に使用する Tableau Server コンピューターのユーザー アカウントと区別します。

ただし、Tableau Server のアイデンティティ ストアを構成して LDAP または Active Directory を使用している場合、および初期管理ユーザーが Tableau Server コンピューターで `tsmadmin` グループのメンバーになっている場合は、これらのアカウントを同一にすることができます。

## 前提条件

このトピックの手順を実行する前に、[Tableau Server のインストールと構成](https://help.tableau.com/current/server-linux/ja-jp/install_config_top.htm)の指示に従って、次の前提条件を満たしてください。

- [TSM のインストールと初期化](https://help.tableau.com/current/server-linux/ja-jp/setup.htm)
- [Tableau Server のライセンス認証と登録](https://help.tableau.com/current/server-linux/ja-jp/activate.htm)
- [初期ノード設定の構成](https://help.tableau.com/current/server-linux/ja-jp/config_general.htm)

Tableau Server で初期化が完了すると、インストール プログラムにより Tableau Server 管理者の作成ページが表示されます。

- セットアップ中にローカル アイデンティティ ストアを構成した場合、使用する名前とパスワードを指定します。
- セットアップ中に LDAP または Active Directory のアイデンティティ ストアを構成した場合は、ディレクトリのメンバーであるユーザー アカウントを指定する必要があります。
- ユーザー名のサフィックスが Tableau Server のプライマリ ドメインと一致しない限り、`username` 値に @ マークを含めることはできません。たとえば、Tableau Server がドメイン "myco.com" に接続する場合、"user@example.com@myco.com" というユーザー名は使用できません。

リモートでインストールを進めている場合には、Tableau Server をインストールしている物理 PC で Tableau サービス マネージャーにサインインする必要があります。または、PC にリモートでアクセスし、シェルより tabcmd [initialuser](https://help.tableau.com/current/server-linux/ja-jp/tabcmd_cmd.htm#initialu) コマンドを実行することもできます。

Tableau Server 用の初期管理アカウントを作成する必要があります。

- セットアップ中にローカル アイデンティティ ストアを構成した場合、使用する名前とパスワードを指定します。
- セットアップ中に LDAP または Active Directory のアイデンティティ ストアを構成した場合は、ディレクトリのメンバーであるユーザー アカウントを指定する必要があります。
- ユーザー名のサフィックスが Tableau Server のプライマリ ドメインと一致しない限り、`username` 値に @ マークを含めることはできません。たとえば、Tableau Server がドメイン "myco.com" に接続する場合、"user@example.com@myco.com" というユーザー名は使用できません。

最初のユーザーを作成するには、次の `tabcmd` コマンド実行します。

`tabcmd initialuser --server http://localhost --username '<new-admin-username>'`

例:

`tabcmd initialuser --server http://localhost --username 'tableau-admin'`

HTTP プロトコルを 80 以外のポートで実行している場合は、ホスト名の後にポートを指定します (例: `--server http://localhost:8080`)。

このコマンドを実行した後、管理者パスワードを入力するようシェルから求められます。

## 次のステップ

Tableau Server 管理者アカウントの作成後は、[インストール後のタスク](https://help.tableau.com/current/server-linux/ja-jp/config_post_install.htm)の構成トピックに従って作業し、展開を続行します。

**重要:** 組み込みの管理ビューを使用する場合は、PostgreSQL ドライバーをインストールする必要があります。サポート対象であるすべてのコネクタのドライバーのリンクおよびインストール手順については、[ドライバーのダウンロード ページ](https://www.tableau.com/ja-jp/support/drivers)で確認できます。