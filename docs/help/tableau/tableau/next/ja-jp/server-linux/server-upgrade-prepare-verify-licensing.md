---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1609b997f0f95d597db1df67f8925527d199dd83cd538edafedad5cf4fc2c5a1
title: サーバーのアップグレード - ライセンス ステータスの確認
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/server-upgrade-prepare-verify-licensing.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/server-upgrade-prepare-verify-licensing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7a5c03957ef5ff186a113d4d263237e2610c77bdf6816f99ca21bdd95177d04
description: Verify licensing status and product keys before a Tableau Server upgrade.
---
[メイン コンテンツに進む](#main-content)

# サーバーのアップグレード - ライセンス ステータスの確認

Tableau Server をアップグレードする前に、現在インストールされているプロダクト キーを確認し、Tableau カスタマー ポータルに記載されているプロダクト キー、メンテナンスの有効期限、およびライセンスの有効期限終了日と比較します。

アップグレード前に、プロダクト キーに関連付けられている有効期限と終了日がすべて最新の状態に設定されている必要があります。

**ステップ 1: ライセンスの有効期限情報を表示します**。

次のコマンドを実行して、Tableau Server インストールにインストールされているすべてのライセンスを表示します。

tsm licenses list

この [tsm licenses list](https://help.tableau.com/v0.0/server-linux/ja-jp/cli_licenses_tsm.htm#TSMLicenseList) コマンドは、すべてのライセンスを返します。各ライセンスには多数のフィールドが含まれています。アップグレードする場合、次の 2 つのフィールドをメモする必要があります。

- サブスクリプション ライセンスごとに、LIC EXP フィールドの日付をメモします。LIC EXP には、ライセンスの有効期限が切れ、Tableau Server が動作を停止する日付が示されています。
- レガシー永続キーごとに、MAINT EXP フィールドをメモします。MAINT EXP には、Tableau Server 展開に対するメンテナンス契約の有効期限が切れる日付が表示されます。

ステップ 2: Tableau サービス マネージャーのライセンス有効期限と [Tableau カスタマー ポータル](http://customer.tableausoftware.com/)に記載されているライセンスの有効期限を比較します。

**ステップ 3: 必要に応じて、ライセンスを更新します**。

Tableau サービス マネージャーのメンテナンス日が最新ではない場合、有効期限が間もなく終了する場合、または有効期限が Tableau カスタマー ポータルに記載されている日付と同じでない場合は、ライセンスを更新します。

ライセンスを更新するには:

1. ブラウザーで TSM を開きます。
    
    http://<tsm-computer-name>:8850
2. **\[構成\]** および \[ライセンス発行\] をクリックし、\[すべて更新\] をクリックします。
    
    ![Tableau Server ライセンスとその有効期限の一覧を表示するライセンス設定ページ。](/tableau/next/ja-jp/server-linux/ja-jp/Img/licensing.png)

上記の手順を実行しても、メンテナンスまたは有効期限の終了日が更新されず、Tableau カスタマー ポータルに現在の日付に近い終了日が表示される場合は、[Tableau テクニカル サポート](http://www.tableau.com/ja-jp/support/request)にお問い合わせください。

アップグレード プロセスの一環としてプロダクト キーのライセンスが再認証されます。

「[サーバーのアップグレード - アカウントの確認](https://help.tableau.com/v0.0/server-linux/ja-jp/server-upgrade-prepare-verify-accounts.htm)」に進みます。