---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 552493e148da6cb91baf78613613d7590b45b4a5c4a6c44f72c62e6c58d6ea5e
title: ATRDiag.exe コマンド ライン リファレンス
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/atrdiag.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/atrdiag.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b9dab7944751737cffc80c6362598a0163e29367c5f117d86eca64bd1c688dc8
description: Command-line reference for ATRDiag.exe to manage login-based and ATR licensing issues.
---
[メイン コンテンツに進む](#main-content)

# ATRDiag.exe コマンド ライン リファレンス

ATRDiag コマンド ライン ユーティリティを使用すると、ログインベースのライセンス管理 と 実行承認 (ATR) 機能に関連するライセンス発行の問題を管理できます。

## シノプシス

`ATRDiag -dumpATR -showAll -showVerbose -product ["Tableau Desktop"]["Tableau Prep"]["Tableau Server"]`

`-subProduct {subProduct} -version {version} -setVersion {version}`

`-log [Trace][Debug][Info][Warn][Error][Fatal][Off] -status -deleteAllATRs`

`-deleteInvalidATRs -deleteATR {atrIdToDelete}`

`-enableATRFeature -disableATRFeature -enableLBLMFeature -disableLBLMFeature`

`-requireLBLMFeature -setDuration {seconds`}

**注:** すべての ATRDiag オプションでは大文字と小文字が区別されません。

## オプション

`-dumpATR`

コマンド プロンプト (存在する場合) に有効な実行承認 (ATR) を表示します。複数の ATR が有効である場合は、`-version/-product/-subProduct/-version` を使用して、どの ATR をダンプするかを制御します。

`-showAll`

レジストリの内容を列挙して、使用可能な ATR を確認します。(一部の ATR は無効な場合があります)。

`-showVerbose`

レジストリの内容を列挙し、`-version/-product/-subProduct/-version` を使用して製品ごとに表示します。

`-product ["Tableau Desktop"]["Tableau Prep"]["Tableau Server"]`

既定は "Tableau Desktop" です。サーバー ATR を表示するには、"Tableau Server" を指定する必要があります。

例: `atrdiag -product "Tableau Server"`

![属性の詳細を示すコマンド プロンプト ウィンドウ。](/tableau/next/ja-jp/server/ja-jp/Img/atrdiag_product_tableau_server.png)

`-subProduct {subProduct}`

既定は　"プロフェッショナル".です。

`-version {version}`

既定なし。このフィールドの有効な値は "Tableau 2021.1" です。

`-setVersion {version}`

\-version の既定値を保持します。

`-log [Trace][Debug][Info][Warn][Error][Fatal][Off]`

ATR のログ情報を表示します。

`-status`

ATR 機能のステータス (有効または無効)、ライセンス サーバーを提供し、ATR をダンプします。

`-deleteAllATRs`

マシン上のすべての ATR を削除します。

`-deleteInvalidATRs`

無効な ATR をすべて削除します。

`-deleteATR {atrIdToDelete}`

ID ごとに ATR を削除します。

`-enableATRFeature`

ATR 機能をオンにします。管理者として実行する必要があります。Tableau Desktop でのみ使用できます。

`-disableATRFeature`

ATR 機能をオフにします。管理者として実行する必要があります。Tableau Desktop でのみ使用できます。

`-enableLBLMFeature`

ログインベースのライセンス管理 をオンにします (LBLM)。管理者として実行する必要があります。

`-disableLBLMFeature`

ログインベースのライセンス管理 をオフにします (LBLM)。管理者として実行する必要があります。

`-requireLBLMFeature`

ログインベースのライセンス管理 (LBLM) 機能を \[必須\] に設定します。管理者として実行する必要があります。

`-setDuration {seconds}`

`ATRRequestedDurationSeconds`を \[秒\] に設定します。管理者として実行する必要があります。

## グローバル オプション

`-h, --help`

任意の項目です。

コマンドのヘルプを表示します。