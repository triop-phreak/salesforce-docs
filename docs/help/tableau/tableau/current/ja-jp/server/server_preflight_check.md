---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7a95735750e7f0bb2ee903c98cf85375d8798c995031da383ebbc416afe4436
title: Tableau Server のプレフライト チェック
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/server_preflight_check.md
canonical_url: https://help.tableau.com/current/server/ja-jp/server_preflight_check.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a4a92b78ee73af71b0ccc43db8df3dc43203a087617f5a5b135a183eb87f856
description: Run the Tableau Server pre-flight check before upgrades.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server のプレフライト チェック

Tableau Server on Windows バージョン 2020.3.0 で導入されたプレフライト チェック (PFC) では、一般的なインストールおよびアップグレードの問題を回避するために、主要なシステム構成の基本的なチェックを行います。

- インストール - Tableau Server on Windows のインストール中に、インストール ディレクトリとデータ ディレクトリに対するパーミッションのチェックが行われます。このチェックで、Tableau Server が正常に実行するにはパーションが適切でないと判断された場合、インストールは失敗しませんが、エラーは管理コントローラー ログに記録されます。
- アップグレード - Tableau Server on Windows のアップグレード中に、スクリプト `upgrade-tsm.cmd` を実行すると、インストール ディレクトリとデータ ディレクトリに対するパーミッションのチェックが実行され、特定のサービスに必要なポートが使用可能であることを確認できます。パーミッションの問題は `app-upgrade.log` に記録されますが、アップグレードはブロックされません。ポートの競合が発生すると、初期化が開始される前にアップグレード プロセスが停止されるため、問題を修正できます。問題の修正は新しいバージョンを初期化する_前_に行うため、問題を調査している間も既存のバージョンを引き続き使用し、`upgrade-tsm`スクリプトを再実行することができます。

## tsm プレフライト チェック コマンド

2 つの tsm コマンドを使用すると、アップグレードを実行する前にパーミッションとポートを確認し、問題を修正できます。

`[tsm maintenance preflight-check permissions](https://help.tableau.com/current/server/ja-jp/cli_maintenance_tsm.htm#tsmmaintenance_preflight_perms)`

`[tsm maintenance preflight-check ports](https://help.tableau.com/current/server/ja-jp/cli_maintenance_tsm.htm#tsmmaintenance_preflight_ports)`