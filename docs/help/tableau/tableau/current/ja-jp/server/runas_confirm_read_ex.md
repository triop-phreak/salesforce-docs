---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 79013c9feff66d8e87b91fc4b11a456c300186580f1784ead2346b7dad0546db
title: フォルダー パーミッションの検証
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/runas_confirm_read_ex.md
canonical_url: https://help.tableau.com/current/server/ja-jp/runas_confirm_read_ex.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e32ce3315457c1e03757803a3ae9c21b5f8f5a5c6285c66ceabeefdb9d3fd81
description: Understand folder permissions required by the Run As service account.
---
[メイン コンテンツに進む](#main-content)

# フォルダー パーミッションの検証

Tableau Server サービスを実行するアカウントは、実行サービス アカウントと呼ばれます。実行サービス アカウントには、Windows コンピューターの特定のフォルダー リソースに対するパーミッションが必要です。

このトピックでは、次の内容について説明します。

- 実行サービス アカウントに必要なパーミッションについての説明。
- 既定以外の場所への Tableau Server のインストールについての情報
- TSM を使用した、既存の実行サービス アカウントに対するパーミッションの再適用方法。

このトピックは、Windows が_システム ドライブ_としてインストールされている場合に参照してください。システム ドライブは、Windows の環境変数 `%WINDIR%` と同じです。Tableau Server がインストールされているドライブは、_インストール ドライブ_と呼ばれます。

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 20%;"> <col style="width: 20%;"> <col style="width: 40%;"> <col style="width: 20%;"></colgroup><tbody><tr><th>リソース</th><th>システムまたはインストール ドライブ</th><th>ファイル パス</th><th>必要なパーミッション</th></tr><tr><td>フォルダー</td><td>system</td><td><code>SYSTEMROOT:\windows\system32</code></td><td>読み取り、フォルダーの内容の一覧表示</td></tr><tr><td>実行可能ファイル</td><td>system</td><td><code>SYSTEMROOT:\windows\system32\cmd.exe</code></td><td>読み取りと実行</td></tr><tr><td>ドライブ ルート</td><td>インストール</td><td>ルート (例:)<code>Local Disk (C:)</code></td><td>読み取り、フォルダーの内容の一覧表示</td></tr><tr><td>フォルダー</td><td>インストール</td><td><code>PROGRAMFILES\Tableau\Tableau Server</code></td><td>変更</td></tr><tr><td>フォルダー</td><td>インストール (システム ドライブ)</td><td><code>\ProgramData\Tableau\Tableau Server\</code></td><td>変更</td></tr><tr><td>フォルダー</td><td>インストール (システム ドライブ以外)</td><td><code>\Tableau\Tableau Server\data\</code></td><td>変更</td></tr></tbody></table>

TSM で実行サービス アカウントを更新すると、バックグラウンド プロセスによって、指定した実行サービス アカウントに対する、Tableau コンピューターでのフォルダー パーミッションが設定されます。

この場合、システム ドライブを既定のフォルダー (C:\\Program Files\\Tableau) にインストールすると、フォルダー パーミッションの構成は TSM によって処理されます。このシナリオに対するフォルダー パーミッションを検証または変更する必要はありません。Tableau Server を別のドライブにインストールする場合は、いくつかのパーミッションを手動で設定する必要があります。

## 既定以外の場所へのインストール

別のドライブの既定以外の場所に Tableau Server をインストールした場合、実行サービス アカウントおよび事前定義したローカル アカウント (ネットワーク サービス、、ローカル サービス、およびシステム。 のインストール フォルダーに対するパーミッションを構成する必要があります。

次のテーブルでは、Tableau Server を既定以外の場所にインストールする場合に適用されるパーミッションについて説明しています。これらのパーミッションはすべて、インストール フォルダーで設定され、インストール フォルダー内のサブフォルダーとファイルによって継承されます。これらのパーミッションは、Tableau Setup プログラムによって構成され、Tableau Server を新しいバージョンにアップグレードするたびに再構成されます。これらのフォルダーに対するパーミッションを変更すると、機能が損なわれる可能性があります。

Tableau Server で使用されるさまざまなアカウントの詳細については、「 [Windows アカウントとパーミッション](https://help.tableau.com/current/server/ja-jp/security_windows_accounts_perms.htm)」を参照してください。

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"> <col style="width: 50%;"></colgroup><tbody><tr><th>このアカウントに対するパーミッションの設定:</th><th>必要なパーミッション</th></tr><tr><td>Tableau Server のインストールとアップグレードに使用するユーザー アカウント</td><td>フル コントロール</td></tr><tr><td>TSM コマンドの実行に使用するユーザー アカウント</td><td>フル コントロール</td></tr><tr><td>システム アカウント</td><td>フル コントロール</td></tr><tr><td>実行サービス アカウント、ネットワーク サービス、およびローカル サービス</td><td>読み取りと実行</td></tr></tbody></table>

## フォルダー パーミッションの再適用

グループ ポリシーやその他のシステム管理ソリューションを使用して、アプリケーション サーバーのパーミッションおよびアカウントを標準化している組織もあります。組織でこのようなソリューションを実行している場合は、実行サービス アカウントで必要となるフォルダー パーミッションに対応するようシステムを設定する必要があります。実行サービス アカウントのフォルダー パーミッションを変更した場合は、TSM を使用してパーミッションを最適用できます。[既存のドメイン実行サービス アカウントを別のアカウントに変更している](https://help.tableau.com/current/server/ja-jp/runas_acct.htm#Reapplyi)を参照してください。