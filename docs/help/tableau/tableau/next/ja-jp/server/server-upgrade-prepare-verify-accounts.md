---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0abe4d7a44c24c30a0626c21d0c8b2af70d4650d14a391bf1042b12d50c649a4
title: サーバーのアップグレード - アカウントの確認
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 797b1608554e23e089b1ef48049d510de767dd00dec93832613a4374e9e8c93d
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[メイン コンテンツに進む](#main-content)

# サーバーのアップグレード - アカウントの確認

Tableau Server をアップグレードする前に、次の 2 つのアカウントのパスワードがあることを確認します。

- ローカル管理者グループのメンバーであるアカウント: Tableau Server のインストールに使用するアカウントは、ローカル管理者グループのメンバーである必要があります。
- 実行サービス アカウント: 組織が Active Directory をアイデンティティ ストアとして使用している場合や、Tableau Server が Active Directory のデータ ソースに接続するように構成されている場合は、アップグレードの実行時に実行サービス アカウントの認証資格情報を手元に置いておくことをお勧めします。

Tableau Server のセットアップでは、アップグレード プロセス中に既存のディレクトリのパーミッションが変更されません。ただし、セットアップを実行する前に、既定以外のパーミッション構成を確認することをお勧めします。

- Tableau Server を既定以外のドライブ (通常、既定は `C:\Program Files` です) にインストールした場合、実行サービス アカウントのパーミッションが、「[既定以外の場所へのインストール](https://help.tableau.com/v0.0/server/ja-jp/runas_confirm_read_ex.htm#Installi)」で指定されている必要なパーミッションに準拠していることを確認します。
- さらに、Tableau Server を実行している PC でパーミッションの範囲が設定されている場合は、それらのパーミッションが、「[Windows アカウントとパーミッション](https://help.tableau.com/v0.0/server/ja-jp/security_windows_accounts_perms.htm)」で指定されている必要なディレクトリ パーミッションに準拠していることを確認します。

「[サーバーのアップグレード - Tableau Server のバックアップ](https://help.tableau.com/v0.0/server/ja-jp/server-upgrade-prepare-backup.htm)」に進みます。