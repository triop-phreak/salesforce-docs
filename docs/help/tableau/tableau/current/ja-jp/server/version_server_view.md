---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4ed02bcfd01b7934bd8902ca2f347992a2c99acd5765a6492eddbce9ded6f1f
title: サーバーのバージョン表示
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/version_server_view.md
canonical_url: https://help.tableau.com/current/server/ja-jp/version_server_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cca9a262aa28a31d48799dd5cd88d9ce9f66e98d56a7dd6dce4f4f705b16a423
description: View the Tableau Server and TSM version numbers.
---
[メイン コンテンツに進む](#main-content)

# サーバーのバージョン表示

実行中の Tableau Server のバージョンは大切です。これによって、アクセス可能な機能や権限が決まります。また場合によっては、アップグレード方法はアップグレード元のバージョンとアップグレード先のバージョンによって決まるため、アップグレードの際にも重要となります。バージョンの確認は、一度見つけ方がわかれば簡単です。

- Tableau Server でのバージョンの表示 — すべてのサーバー ユーザーは、サーバー Web UI の \[ヘルプ\] メニューから、Tableau Server のバージョンを表示できます。
- Tableau サービス マネージャー (TSM) でのバージョンの表示 — TSM 管理者は、TSM コマンド ライン (CLI) から TSM と Tableau Server のバージョンを表示できます。

## Tableau Server Web UI からのサーバー バージョンの表示

- Tableau Server へのログイン中に、情報アイコン (![情報アイコン。](/tableau/current/ja-jp/server/ja-jp/Img/icon_info.png))、\[Tableau Server について\] をクリックします。
    
    ![\[検索ヘルプ\]、\[サーバー ヘルプ\]、\[サポート\]、および \[Tableau Server について\] のオプションを含むドロップダウン メニュー。](Img/help_menu.png)
    
    Tableau Server のバージョンが \[Tableau Server について\] ダイアログ ボックスに記載されています。
    
    ![Tableau Server のバージョンと著作権に関する情報を表示するダイアログ ボックス。](/tableau/current/ja-jp/server/ja-jp/Img/about_server_windows.png)

## TSM コマンド ラインからのサーバー バージョンと TSM バージョンの表示

1. 最初のノード (TSM がインストールされているノード) で管理者としてコマンド プロンプトを開きます。
2. 次のコマンドを実行します。
    
    `tsm version`

出力に Tableau サービス マネージャー (TSM) と Tableau Server のバージョンが表示されます。

例:

C:\\>tsm version  
Tableau Services Manager command line version 20182.18.1214.0751.  
Tableau Server version 20182.18.1214.0751.

## 短いバージョン、長いバージョン、version\_code

バージョン番号を知る必要があるほとんどの場合、"短い" バージョンを知る必要があります。このバージョン番号は \[Tableau Server について\] ダイアログ ボックスに表示され、メジャー バージョン、マイナー バージョン、およびメンテナンス バージョンの 3 つの部分で構成されています。短いバージョン番号は `nnnn.n.n` の形式です。例: `2018.2.5`.

長いバージョンにはメジャー バージョン番号とマイナー バージョン番号のほか、他のビルド固有の情報が含まれ、`nnnnn.nn.nnnn.nnnn` の形式で、20182.18.1214.0751 などとなります。このドキュメントで `<version_code>` への参照があるときは、長いバージョンを意味します。このドキュメントでは、この `version_code` や長いバージョンへの参照は、インストール場所やスクリプトまたはビン ディレクトリへのパスについて取り上げている場合に最も多く行われます。

Tableau Server は `\packages` フォルダーの、パス名に長いバージョンを含む場所にインストールされています。つまり、`\packages` ディレクトリ内の場所に移動しようとしている場合は、長いバージョンを含める必要があります。たとえば、`\scripts` フォルダーでは次のとおりです: 既定のディレクトリは次のとおりです。`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`。

例: `C:\Program Files\Tableau\Tableau Server\packages\scripts.20182.18.1214.0751`

### 長いバージョン番号の確認

また、この長いバージョンは、\[Tableau Server について\] ダイアログ ボックスでかっこに囲まれて表示されています。

![Tableau Server のバージョン番号 2018.2.5 (20182.18.1214.0751) と 64 ビット Windows が表示されたダイアログ ボックス。](/tableau/current/ja-jp/server/ja-jp/Img/about_server_windows-long.png)