---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0739bc87fa67512c29b1bfbd0df50a76e584450e65e3d645ce03c4187ac8814e
title: アップグレード後のクリーニング
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 535016ca7521c9fa9ceb7ef94eeb1cb85e8071443c955c1b32d4efb17800575b
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[メイン コンテンツに進む](#main-content)

# アップグレード後のクリーニング

「[Tableau Server のアップグレードの仕組み](https://help.tableau.com/v0.0/server-linux/ja-jp/server-upgrade-how-upgrade-works.htm)」で説明したように、Tableau Server のアップグレード プロセスでは、既存のバージョンと同じ場所に新しいバージョンがインストールされます。アップグレードが完了し、検証が完了したので、古いバージョンの Tableau Server を削除してディスク領域を解放できます。この手順はオプションです。

## 以前のバージョンをアンインストールする

この手順は、新しいバージョンの Tableau Server にアップグレードした後に、以前の Tableau Server バージョンのパッケージをアンインストールしてディスク容量を空けるために使用します。

1. environment.bash ファイルで、現在使用している Tableau Server のバージョンを確認します。コマンド プロンプトで、次のように入力します。
    
    grep TABLEAU\_SERVER\_DATA\_DIR\_VERSION /etc/opt/tableau/tableau\_server/environment.bash
2. コンピュータにインストールされる Tableau Server パッケージのバージョンを決定します。
    
    - CentOS を含む RHEL ライクなディストリビューションで、次のコマンドを実行します。
        
        yum list installed tableau-server"\*"
    - Ubuntu で、次のコマンドを実行します。
        
        apt list --installed tableau-server"\*"
3. パッケージ マネージャーを使用して Tableau Server パッケージを削除します。
    
    - CentOS を含む RHEL ライクなディストリビューションで、次のコマンドを実行します。
        
        sudo yum remove tableau-server-<version>.x86\_64
    - Ubuntu で次のコマンドを実行します。
        
        ```
        sudo apt-get purge tableau-server-<version>
        ```