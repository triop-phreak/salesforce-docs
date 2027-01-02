---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05f6a912a3a596016a4652e426d78763994f6a1cdc46ae2317d552fc6f3137a2
title: "クイック スタート: Tableau Server でログインベースのライセンス管理を使用する"
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/license_lblm_quick_start.md
canonical_url: https://help.tableau.com/current/server/ja-jp/license_lblm_quick_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57ce73b2f7d8b9c8642b95de6a0252f236ffcb58e7dc3e0d28eda5178be83581
description: Quick start for using login-based license management with Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# クイック スタート: Tableau Server でログインベースのライセンス管理を使用する

以下の手順を使用すると、ログインベースのライセンス管理 ですぐに起動して実行できます。

### ステップ 1: Tableau Server のインストール

ログインベースのライセンス管理 を使用して Tableau をライセンス認証するには、Tableau Server バージョン 2021.1 以降をインストールし、ログインベースのライセンス管理 が有効になっているプロダクト キーを使用してライセンス認証する必要があります。ログインベースのライセンス管理 を使用すると、Tableau の Creator ユーザーが Tableau Desktop または Tableau Prep Builder にサインインしてライセンス認証することができます。

**注:** Tableau カスタマー ポータルで Tableau Server のプロダクト キーが ログインベースのライセンス管理 に対して有効になっていない場合は、Tableau アカウントの担当者に連絡してください。

次のトピックでは、Tableau Server のインストールと、ログインベースのライセンス管理 を使用した Tableau Desktop と Tableau Prep Builder のライセンス認証に関する追加情報を確認できます。

- [Tableau Server のインストールと構成](https://help.tableau.com/current/server/ja-jp/install_config_top.htm)
- [Tableau Server on Windows を使い始める](https://help.tableau.com/current/server/ja-jp/get_started_server.htm)

ログインベースのライセンス管理 の構成オプションを変更するには、または Tableau Server で ログインベースのライセンス管理 を無効にするには、[「ログインベースのライセンス管理設定の変更」](https://help.tableau.com/current/server/ja-jp/license_lblm.htm#Step_2)を参照してください。

### ステップ 2: Tableau Server への許可されたユーザーの追加

Tableau Server をライセンス認証した後、[許可されたユーザーを追加](https://help.tableau.com/current/server/ja-jp/users_add.htm)できます。ユーザーを追加するときは、そのユーザーのサイト ロール (Creator、Explorer、サイト管理者など) を選択する必要があります。Tableau Desktop または Tableau Prep Builder をライセンス認証するユーザーは、Creator のサイトロール (Creator またはサイト管理者 Creator) に割り当てられている必要があります。サイト ロールの詳細については、[ユーザーのサイト ロールの設定](https://help.tableau.com/current/server/ja-jp/users_site_roles.htm)を参照してください。

### ステップ 3: Tableau Desktop または Tableau Prep Builder のライセンス認証

Creator ユーザーは、ログインベースのライセンス管理 を使用してライセンス認証する前に、Tableau Desktop または Tableau Prep Builder、あるいはその両方をコンピューターにダウンロードしてインストールする必要があります。詳細については、「[ユーザー インターフェイスからの Tableau Desktop または Tableau Prep Builder のインストール](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_download_and_install.htm)」を参照してください。

1. Tableau Desktop または Tableau Prep Builder を起動します。
    
    Tableau Desktop または Tableau Prep Builder を初めて起動する場合は、Tableau Prep Builder の 14 日間の無料トライアルを開始するか、Tableau Desktop 無料エディションをダウンロードするか、Tableau をライセンス認証するかを選択できます。
2. \[Tableau のアクティブ化\] をクリックします。
3. \[Tableau のライセンス認証\] 画面で、\[サーバーにサインインしてライセンス認証\] をクリックし、ログインベースのライセンス管理 を使用して Tableau にサインインしてライセンス認証します。
4. プロンプトが表示されたら、Tableau Server の URL を指定し、自分の認証資格情報を使用してサインインします。
5. Tableau Server によって認証されると、Tableau Desktop または Tableau Prep Builder、あるいはその両方がライセンス認証され、使用できるようになります。