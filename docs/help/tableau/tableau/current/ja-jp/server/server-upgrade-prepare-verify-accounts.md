---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07597a3a4ed22f7f3bef642c187752246390666db3d9bbb63b322a758695a572
title: サーバーのアップグレード - アカウントの確認
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/server-upgrade-prepare-verify-accounts.md
canonical_url: https://help.tableau.com/current/server/ja-jp/server-upgrade-prepare-verify-accounts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 468057c264bf575bbe6c3f8f8ace1318a1b6c7e50d67a368874b829059fced5d
description: Verify account passwords and permissions before a Tableau Server upgrade.
---
[メイン コンテンツに進む](#main-content)

# サーバーのアップグレード - アカウントの確認

Tableau Server をアップグレードする前に、次の 2 つのアカウントのパスワードがあることを確認します。

- ローカル管理者グループのメンバーであるアカウント: Tableau Server のインストールに使用するアカウントは、ローカル管理者グループのメンバーである必要があります。
- 実行サービス アカウント: 組織が Active Directory をアイデンティティ ストアとして使用している場合や、Tableau Server が Active Directory のデータ ソースに接続するように構成されている場合は、アップグレードの実行時に実行サービス アカウントの認証資格情報を手元に置いておくことをお勧めします。

Tableau Server のセットアップでは、アップグレード プロセス中に既存のディレクトリのパーミッションが変更されません。ただし、セットアップを実行する前に、既定以外のパーミッション構成を確認することをお勧めします。

- Tableau Server を既定以外のドライブ (通常、既定は `C:\Program Files` です) にインストールした場合、実行サービス アカウントのパーミッションが、「[既定以外の場所へのインストール](https://help.tableau.com/current/server/ja-jp/runas_confirm_read_ex.htm#Installi)」で指定されている必要なパーミッションに準拠していることを確認します。
- さらに、Tableau Server を実行している PC でパーミッションの範囲が設定されている場合は、それらのパーミッションが、「[Windows アカウントとパーミッション](https://help.tableau.com/current/server/ja-jp/security_windows_accounts_perms.htm)」で指定されている必要なディレクトリ パーミッションに準拠していることを確認します。

「[サーバーのアップグレード - Tableau Server のバックアップ](https://help.tableau.com/current/server/ja-jp/server-upgrade-prepare-backup.htm)」に進みます。