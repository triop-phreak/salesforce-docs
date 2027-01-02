---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8fb16cb6f2bccb7cda2796b0278a1969a71a6c93e84d813425b88c7b4e9b41a
title: Tableau Desktop ライセンスの有効期限
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/adminview_desktop_license_expiration.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/adminview_desktop_license_expiration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d928f416aa83fddd3b1f1b7d1dc5ef015277e0ed2074f1b9dc27008311763de6
description: Monitor Tableau license expiration dates and statuses using this Tableau Server admin view.
---
[メイン コンテンツに進む](#main-content)

# Tableau Desktop ライセンスの有効期限

**注:** このビューは、サーバー管理者のみが使用できます。マルチサイト展開でサーバー ビューにアクセスするには、サイト メニューをクリックし、**\[すべてのサイトを管理\]** を選択します。管理ビューへの移動方法の詳細については、[管理ビュー](https://help.tableau.com/current/server-linux/ja-jp/adminview.htm) を参照してください。

サーバー管理者は、Tableau Desktop ライセンスの有効期限\] ビューを使用して、組織内のどの Tableau Desktop ライセンスの有効期限が切れているか、またはメンテナンスの更新が必要かについての情報を確認できます。これにより、より効率的にライセンスを管理することができます。このビューを使用することで、次の質問の答えが得られます。

- 期限切れになった期間ライセンス
- メンテナンス期限が切れた恒久版ライセンスはどれですか。
- メンテナンス更新が近づいている恒久版ライセンスはどれですか。

ライセンスを更新するか更新に関する追加情報を入手するには、[「Tableau ライセンスの更新方法」](https://www.tableau.com/ja-jp/support/renew)を参照してください。

**注:** ライセンスに関するデータを取得するには、Tableau Server にデータを送信するよう Tableau Desktop の各コピーを設定する必要があります。この設定はインストール時に、Tableau のインストールや設定を行うため、スクリプトやサードパーティ製ソフトウェアを使用して実行できます。詳細については、[「Tableau Desktop ライセンス レポートの構成](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_reporting_admin.htm)」を参照してください。  
  
ライセンス データを表示するには、Tableau Server で Tableau Desktop ライセンス レポートを有効にする必要があります。[「Tableau Desktop ライセンス レポートの有効化と構成](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_reporting_admin.htm#enable)」を参照してください。

フィルター:

- **プロダクト キー** - 文字列を入力してダッシュボードをフィルターし、文字列を含むライセンスのみを表示します。たとえば、TDTD で開始するライセンスのみを表示するには、「TDTD」と入力してから、Return を押してビューをフィルターします。文字列の最後にある "x" をクリックしてフィルターをリセットします。
- **部門** - このフィルターを使用し、ダッシュボードがライセンスを表示する部門をコントロールします。フィルターは、Tableau Desktop の登録時に使用された \[部門\] 値に基づいて生成されます。
- **期間** - このフィルターを使用し、ダッシュボードが情報を表示する時間の長さをコントロールします。

このビューには、ビューの一番上で設定されたフィルターの影響を受ける、次の表が含まれます。

- メンテナンス有効期限切れのキー — この表は、メンテナンスの有効期限が切れたプロダクト キーを示し、縦線は 6 か月のメンテナンス更新期間が終了する時期を示します。キーのメンテナンス有効期限から 6 か月以上が経過している場合、サポートまたはアップグレードを利用するには新しくキーを購入する必要があります。
- **期限切れの期間ライセンス** — 期限切れの期間プロダクト キーを示します。
- 自分のキーのメンテナンス スケジュール — キーとメンテナンスの状態を示します。