---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d0b9d0bee2d61c2b3f4f2b87fe7b074829c604e520ebe796f9b7516f42dfe1a
title: Content Migration Tool コマンド ライン インターフェイスの使用
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/cmt-command_line.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/cmt-command_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9cada7ddf72ed9d053a6ff4e164247743a3862c8f32633363cadb9210487ab4e
description: Reference for the Content Migration Tool tabcmt.cmd command-line interface for migrate, license, and update.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Content Migration Tool コマンド ライン インターフェイスの使用

Tableau Content Migration Tool には、コマンド ライン インターフェイス、`tabcmt.cmd` がインストール フォルダーに含まれています。既定のインストール フォルダーは `%PROGRAMFILES%\Tableau\Tableau Content Migration Tool` (32 ビットの Windows) または `%PROGRAMFILES(x86)%\Tableau\Tableau Content Migration Tool`(64 ビットの Windows) です。

**注:** `tabcmt.cmd` ユーティリティは、Content Migration Tool コンソール ランナーである `tabcmt-runner.exe` と同じではありません。コンソール ランナーは、コマンド ラインから移行を実行するために使用する、独立したコマンド ライン ユーティリティです。Content Migration Tool コンソール ランナーの使用については、[Tableau Content Migration Tool コンソール ランナーの使用](https://help.tableau.com/current/server-linux/ja-jp/cmt-deployment_console_runner.htm)を参照してください。

`tabcmt` コマンド ラインで使用できるコマンドは、次のとおりです。

- [migrate](#migrate)
- [help](#help)
- [update](#update)
- [version](#version)

## migrate

移行計画ファイルを GUI の移行ステップに開きます。

tabcmt migrate <plan file>

## help

コマンド ライン インターフェイスと使用可能なコマンドに関する一般的なヘルプを示します。

### 例

使用可能なコマンドをすべて表示する場合:

tabcmt help

特定のコマンドのヘルプおよび使用状況情報を表示する場合:

tabcmt help <command>

## license

2022 年 7 月に非推奨になりました

このコマンドは、レガシー ライセンスにのみ適用されます。現在のユーザーのアプリケーション ライセンスを管理します。

### 例

現在のライセンス情報を表示する場合:

tabcmt license

現在のライセンスを削除/認証解除する場合:

edt license remove

シリアル キーまたはオフライン ライセンス キーを設定/ライセンス認証する場合:

tabcmt license <key>

ライセンス ファイルを使用して設定/ライセンス認証する場合:

tabcmt license <file path> \[--passphrase=<password>\]

## update

アプリケーション更新のオプションを管理します。

### 例

現在の更新設定を表示する場合:

tabcmt update

自動更新通知を有効または無効にする場合:

tabcmt update --disabled=<true|false>

URL を設定して更新情報を検出またはダウンロードする場合:

tabcmt update --url=<url>

ベータ版の更新プログラムの表示を有効または無効にします。安定したリリースの更新プログラムのみを表示するには、false に設定します。

tabcmt update --beta=<true|false>

## version

現在のアプリケーションのバージョン情報を表示します。

tabcmt version

## 実行可能なユーザー

コマンド ライン インターフェイスを使用するには、次のものがすべて必要です。

- Content Migration Tool マシンでの管理者権限。
- Tableau サイトのユーザー アカウント (Explorer 以上の役割を持つ)。
- ソース サイトでのワークブックのダウンロード/コピーを保存パーミッション。
- 展開先サイトのパブリッシュ権限。