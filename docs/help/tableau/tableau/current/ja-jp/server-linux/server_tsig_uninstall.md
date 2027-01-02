---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72be691f14cdb41f5235d75b65dbabfa0e9af7a1d2f0ba16abc629553aa5aa4a
title: Tableau Server の独立したゲートウェイのアンインストール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 11ae0302a8d667d8cceaf08cb57c447c53b55b069fd867f7ca965936a31a85b3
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
    
    独立したゲートウェイを Linux コンピューターからアンインストールするには、`/opt/tableau/tableau_tsig/packaged/scripts.<version_code>` ディレクトリにあるスクリプト `tableau-tsig-obliterate` を実行します。これにより、コンピューターから独立したゲートウェイが完全に削除されます。
    
    sudo /opt/tableau/tableau\_tsig/packages/scripts.<version\_code>/tableau-tsig-obliterate -y -y -y

独立したゲートウェイのインスタンスをアンインストールするには、TSM を使用してサーバー クラスタからインスタンスを削除し、Tableau Server が完全に再構成されてから、インストールされているコンピューターから独立したゲートウェイをアンインストールします。TSM を使用して Tableau Server からインスタンスを削除すると、TSM から独立したゲートウェイのインスタンスに通信が送信されなくなるため、独立したゲートウェイは構成の変更を認識できなくなります。しかし、独立したゲートウェイは最後に認識された構成に基づいて応答を続け、Tableau Server もそれらの応答を受け入れ続けます。また、独立したゲートウェイのインスタンスを実行しているコンピューターからそれを削除する必要があります。