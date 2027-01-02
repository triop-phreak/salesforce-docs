---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15485c2ece628f41aa352376c3962c567a2c701a13579c67ae4a73be5f271993
title: アップグレード後のクリーニング
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1645cb27014fc051cd8608d2fe89afc3281db76f757ea6c847a3d872965e56df
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[メイン コンテンツに進む](#main-content)

# アップグレード後のクリーニング

「[Tableau Server のアップグレードの仕組み](https://help.tableau.com/current/server-linux/ja-jp/server-upgrade-how-upgrade-works.htm)」で説明したように、Tableau Server のアップグレード プロセスでは、既存のバージョンと同じ場所に新しいバージョンがインストールされます。アップグレードが完了し、検証が完了したので、古いバージョンの Tableau Server を削除してディスク領域を解放できます。この手順はオプションです。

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