---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4555b2db5eb8d6171f438c4169dfa30085df0e146ab8707cde8fee15c3a4c5e3
title: ユーザー インターフェイスのアンインストーラーの使用
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/desktopdeploy/desktop_deploy_uninstall_ui.md
canonical_url: https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_uninstall_ui.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee2126feefbbb727068c441a984155f1459b9c7170427231d5316c69c03187df
description: Uninstall Tableau Desktop or Prep Builder using the user interface uninstaller.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[メイン コンテンツに進む](#main-content)

# ユーザー インターフェイスのアンインストーラーの使用

コンピューターには複数の Tableau Desktop と Tableau Prep Builder のインストールが可能です。古いバージョンを削除する場合や、既定の設定でクリーン インストールを実行する場合は、環境設定、保存されているアプリケーションの状態、およびサンプル ファイルなどを含めて、製品を完全に削除することができます。

**Windows**

1. \[コントロール パネル\] > \[プログラム\] > \[プログラムと機能\] に移動します。
2. プログラムのリストから、Tableau 製品を右クリックし、\[アンインストール/変更\] を選択します。
3. \[Modify Setup (セットアップの変更)\] メニューから、\[アンインストール\] を選択します。
4. C:/Program Files/Tableau に移動します。
5. アンインストールした Tableau 製品のバージョンの Tableau < バージョン >フォルダーを削除します。

**Mac**

1. アプリケーション フォルダーから、Tableau アプリケーションを削除します。
2. ドキュメント フォルダーから、マイ Tableau リポジトリを削除します。ユーザーが作成したファイルは必ず保存してください。マイ Tableau リポジトリを削除する代わりに、フォルダーの名前を変更することができます。例: _マイ Tableau リポジトリ バックアップ_
3. ライブラリ フォルダーの環境設定から、名前が com.tableau で始まるすべてのファイルを削除します。
4. ライブラリ フォルダーにある \[Saved Application State (保存されているアプリケーションの状態)\] から、名前が com.tableau で始まるすべてのフォルダーを削除します。

Mac では、一部のフォルダーが非表示になっています。

- 非表示のフォルダーを表示するには、Command + Shift + Dot を押します。
- 非表示のフォルダーに移動するには:
    1. フォルダーで、\[移動\] > \[フォルダーに移動...\] を選択します。(Command + Shift + G)
    2. ダイアログ ボックスで、~/Library/Preferencesなどのフォルダー名を入力します。

> ~ は、/Users/ < _username_ > にある現在のユーザーのホーム ディレクトリへのショートカットです。影響を受けるコンピューターで、複数のユーザーが Tableau Desktop または Tableau Prep を使用している場合は、ユーザーごとにステップ 2 ～ 4 を繰り返します。