---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b50d5c3e0cd6971b97bb95ac98f03f633b1448b799a4e5b97a246911962c70b7
title: ライセンス発行タスクの自動化
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/license_automating.md
canonical_url: https://help.tableau.com/current/server/ja-jp/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 00e00d3db4d0e20ad1b48151cc22fec6e849ffdbc22a1051c4f9703b46d4c1ff
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[メイン コンテンツに進む](#main-content)

# ライセンス発行タスクの自動化

コマンドライン オプションを使用すると、Tableau Server の一般的なライセンス発行タスクを自動スクリプトで実行できます。

Tableau Desktop のこれらのライセンス発行タスクを自動スクリプトで実行する場合は、「[Tableau Desktop の展開](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_automate.htm)」を参照してください。

## コマンド ライン ツール オプションと改善されたスクリプト自動化

`tabinstallck.exe` というユーティリティを使用すると、サーバー プロダクト キーのライセンス認証、更新、ライセンス認証の解除をスクリプト作成できます。`tabinstallck.exe` は、最初のノードの Tableau Server \\bin ディレクトリにインストールされます。既定では、次になります。

`C:\Program Files\Tableau\Tableau Server\packages\bin.<version_code>`

`tsm licenses` を使用して、ライセンス タスクを管理します (例: Tableau Server プロダクト キーのオンラインまたはオフラインでのライセンス認証/ライセンス認証解除、オフラインでのライセンス認証/ライセンス認証解除でのファイルの関連付け)。ただし、 Tableau Server は既に展開して構成する必要があります。これらのライセンス タスクは、[Tableau サービス マネージャー API](http://onlinehelp.tableau.com/v0.0/api/tsm_api/ja-jp/index.htm) を使用して自動化できます。また、`tabinstallck.exe` では、構成が完了していない新しい Tableau Server インストールのライセンス発行手順をスクリプト作成する方法を提供します。

`tabinstallck.exe` を使用するには、プライマリTableau Serverノードで管理者としてコマンドまたはスクリプトを実行する必要があります。

**注**: `tabinstallck.exe` ではオフラインでのライセンスの認証および解除はサポートされていません。詳細については、[オフラインでの Tableau Server の有効化](https://help.tableau.com/current/server/ja-jp/activate_off.htm)を参照してください。

## フォワード プロキシ サーバーを使用したプロダクト キーの操作

Tableau Server を実行しているコンピューターがフォワード プロキシを使用してインターネットに接続するよう構成されている場合、プロダクト キーをライセンス認証、更新、またはライセンス認証解除しようとする前に、[フォワード プロキシを使用したプロダクト キー操作の構成](https://help.tableau.com/current/server/ja-jp/activate_proxy.htm)のトピックの手順に従ってください。

## ライセンス認証

`-activate` オプションを使用して、次のように Tableau Server をライセンス認証します。

start/wait tabinstallck.exe -activate <product\_key>

## 更新

`-refresh` オプションを使用して、次のようにTableau Serverライセンスを更新します。

start/wait tabinstallck.exe -refresh <product\_key>

## ライセンス認証の解除

`-return` オプションを使用して、次のように Tableau Server のライセンス認証を解除します。

start/wait tabinstallck.exe -return <product\_key>

## 例

Tableau Server をライセンス認証するスクリプトの例は次のとおりです。

@echo off
start/wait tabinstallck.exe -activate <product\_key>
if %errorlevel% EQU 0 (ECHO SUCCESS) ELSE (ECHO FAILED)

## エラー処理

`tabinstallck.exe` を使用してTableau Serverライセンス発行タスクを自動化すると、ERRORLEVEL 環境変数の出口コードにステータス情報が返されます。ライセンス認証が成功すると、出口コードは `0` (ゼロ) になります。以下の表は、ライセンス認証プロセスの出口コードとその意味を一覧したものです。`tabinstallck.log` ファイルでもエラー情報を見つけることができます。このログ ファイルは既定でTableau Serverの \\logs フォルダーにあります。

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`

既定では ProgramData フォルダーは非表示になっています。

このサンプル スクリプトは、Tableau Server のライセンス認証の方法、無効なプロダクト キー (536871018) と一般的なライセンス発行の問題 (536871012) など、特定のエラーの確認方法について示したものです。

@echo off
start/wait tabinstallck.exe -activate  _<product\_key>_
if %errorlevel% EQU 536871018 (ECHO TABLEAU\_ERROR\_LICENSING\_INVALID\_KEY)
if %errorlevel% EQU 536871012 (ECHO TABLEAU\_ERROR\_LICENCING\_GENERAL)
if %errorlevel% EQU 0 (ECHO SUCCESS)

<table class="simple-table"><colgroup><col> <col> <col></colgroup><tbody><tr><th>終了コード</th><th>メッセージ</th><th>値</th></tr><tr><td><code>536871012</code></td><td><code>TABLEAU_ERROR_LICENSING_GENERAL</code></td><td>ライセンス発行操作中に不明なエラーが発生しました。</td></tr><tr><td><code>536871013</code></td><td><code>TABLEAU_ERROR_LICENSING_INTERNAL</code></td><td>製品は、内部ライセンス発行エラーにより起動できません。</td></tr><tr><td><code>536871014</code></td><td><code>TABLEAU_ERROR_LICENSING_SETUP</code></td><td>製品は、内部ライセンス発行エラーにより起動できません。</td></tr><tr><td><code>536871015</code></td><td><code>TABLEAU_ERROR_LICENSING_CONNECT</code></td><td>Tableau ライセンス サーバーへの通信中にエラーが発生しました。</td></tr><tr><td><code>536871017</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_ASR</code></td><td>ASR のライセンス認証中にエラーが発生しました。</td></tr><tr><td><code>536871016</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_GENERAL</code></td><td>ライセンス認証に失敗しました。再試行してください。</td></tr><tr><td><code>536871018</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_KEY</code></td><td>プロダクト キーが無効です。</td></tr><tr><td><code>536871019</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_OFFLINE</code></td><td>オフラインでのライセンス認証を完了できません。</td></tr><tr><td><code>536871020</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_MODEL</code></td><td>ライセンス サーバーからエラーが返されました。詳細については、Tableau ログ ファイルを確認してください。</td></tr><tr><td><code>536871021</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_MAX_REHOSTS</code></td><td>このライセンス認証の解除制限に到達したため、ライセンス認証を解除できませんでした。</td></tr><tr><td><code>536871033</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_MAX_EXTRA_ACTIVATIONS</code></td><td>このライセンスの認証制限に到達したため、ライセンス認証できませんでした。</td></tr><tr><td><code>536871022</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_GENERAL</code></td><td>ライセンス取り消し操作中に不明なエラーが発生しました。プロダクト キーを確認するか、サポートに連絡してください。</td></tr><tr><td><code>536871023</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_NONE_FOUND</code></td><td>ライセンスが見つかりません。</td></tr><tr><td><code>536871024</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED</code></td><td>期限切れのプロダクト キーのみが見つかりました。</td></tr><tr><td><code>536871025</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_TRIAL</code></td><td>このバージョンの試用期間は終了しています。</td></tr><tr><td><code>536871026</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_SUBSCRIPTION</code></td><td>プロダクト キーが期限切れです。</td></tr><tr><td><code>536871027</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_MAINTENANCE</code></td><td>メンテナンス期限が切れています。</td></tr><tr><td><code>536871028</code></td><td><code>TABLEAU_ERROR_LICENSING_RESYNC_GENERAL</code></td><td>プロダクト キーを同期化できませんでした。</td></tr><tr><td><code>536871029</code></td><td><code>TABLEAU_ERROR_LICENSING_REGISTRATION_GENERAL</code></td><td>製品登録中にエラーが発生しました。</td></tr><tr><td><code>536871030</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_INSTALL</code></td><td>ライセンス発行操作中に不明なエラーが発生しました。</td></tr><tr><td><code>536871031</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_UNINSTALL</code></td><td>ライセンス発行操作中に不明なエラーが発生しました。</td></tr><tr><td><code>536871032</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_NOT_PRESENT</code></td><td>FLEXnet ライセンス サービスがシステムに存在しません。</td></tr></tbody></table>