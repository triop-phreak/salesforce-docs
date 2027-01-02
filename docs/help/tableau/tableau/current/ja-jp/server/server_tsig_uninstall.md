---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c477cb536b89bd175d616563d2fd8a043f84b601203829e4fb7a4a784c5bddca
title: Tableau Server の独立したゲートウェイのアンインストール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/current/server/ja-jp/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ebd8c7b629f0e9c096d28951b9e1565c4ce9cbdfa8c88ce5f0a7d80d867da6e7
description: Uninstall Tableau Server Independent Gateway.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# Tableau Server の独立したゲートウェイのアンインストール

このトピックでは、Tableau Server の独立したゲートウェイをアンインストールするプロセスについて説明します。

## 独立したゲートウェイのアンインストール

独立したゲートウェイのアンインストールは、2 段階のプロセスです。

1. TSM を使用して Tableau Server の独立したゲートウェイのインスタンスを無効にします。
    
    Tableau Server で独立したゲートウェイを無効にするには、最初の Tableau Server ノードのコマンド プロンプトで次のコマンドを実行します。
    
    tsm topology external-services gateway disable
2. アップグレードする独立したゲートウェイのインスタンスを、それを実行しているコンピューターからアンインストールします。
    
    Windows コンピューターから独立したゲートウェイをアンインストールするには、セットアップ プログラムを実行し、\[アンインストール\] を選択します。セットアップ プログラムが終了すると、独立したゲートウェイがアンインストールされます。

独立したゲートウェイのインスタンスをアンインストールするには、TSM を使用してサーバー クラスタからインスタンスを削除し、Tableau Server が完全に再構成されてから、インストールされているコンピューターから独立したゲートウェイをアンインストールします。TSM を使用して Tableau Server からインスタンスを削除すると、TSM から独立したゲートウェイのインスタンスに通信が送信されなくなるため、独立したゲートウェイは構成の変更を認識できなくなります。しかし、独立したゲートウェイは最後に認識された構成に基づいて応答を続け、Tableau Server もそれらの応答を受け入れ続けます。また、独立したゲートウェイのインスタンスを実行しているコンピューターからそれを削除する必要があります。