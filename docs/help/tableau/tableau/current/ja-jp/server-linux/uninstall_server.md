---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 235837804a7358cd5b78ca3daa1018ebc2e9cd2423acf57fb5b09fa95bdf9002
title: Tableau Server のアンインストール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/uninstall_server.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/uninstall_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 707f53993720543cceca4a196007e13a7b96dd46c1349b5ebd90a2dd8d10d9c2
description: Uninstall a version of Tableau Server.
---
[メイン コンテンツに進む](#main-content)

# Tableau Server のアンインストール

アップグレードを行う前に Tableau をアンインストールしないでください。アップグレードの詳細については、「[Tableau Server のアップグレード (Linux)](https://help.tableau.com/current/server-linux/ja-jp/sug_plan.htm)」を参照してください。

同時に複数のバージョンの Tableau Server をインストールできるようになりました。これにより、既存のバージョンを実行しながらほとんどのアップグレードを実行できるようになるため、ユーザーへのダウンタイムおよび影響が軽減します。アップグレードが完了したら、以前のバージョンをアンインストールできます。これにより、ディスク領域を解放します。以前のバージョンをアンインストールする必要はありません。

この記事では、新しいバージョンへのアップグレード後に以前のバージョンをアンインストールする方法について説明しています。

## Tableau Server のアンインストールと完全な削除

Tableau Server on Linux がサポートする主な「アンインストール」シナリオは次の 2 種類です。

- **Tableau Server のアンインストール:** Tableau Server を新しいバージョンに_アップグレードしたら_、以前のバージョンをアンインストールしてディスク領域を解放することができます。引き続き、Tableau のアンインストールに関する情報を参照してください。
- **Tableau Server の削除:** Tableau Server を完全にコンピューターから削除したい場合は、Tableau 提供のスクリプトを使用して Tableau Server およびすべての関連するファイルを削除できます。_これにより、全データおよびサーバー コンポーネントが削除されるので、PC を Tableau 前の状態にリセットしたい場合にだけ行ってください。_テクニカルサポートがインストールに関する問題のトラブルシューティングを行う際に、このステップが推奨される場合は実行する必要があるかもしれません。Tableau を削除する前に、データのバックアップを作成することをお勧めします。バックアップ ファイルは、コンピューター上の Tableau のインストールとは異なる安全な場所に保存してください。Tableau Server の完全な削除では、事前に他のバージョンをアンインストールすることはありません。スクリプトはコンピューターに存在するすべての既存のバージョンをアンインストールします。既存のバージョンをすでにアンインストール済で、Tableau を完全に削除したい場合、そうするためのスクリプトを一時的な場所で検索可能です。詳細については、[コンピュータから Tableau Server を削除する](https://help.tableau.com/current/server-linux/ja-jp/remove_tableau.htm)を参照してください。

## Tableau Server パッケージのアンインストール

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

### 誤ってアンインストールした Tableau Server パッケージの再インストール

現在実行中のバージョンの Tableau Server のパッケージはアンインストール_しない_でください。サーバーが使用できなくなります。Tableau Server とそのファイルすべてを完全に削除するには、[コンピュータから Tableau Server を削除する](https://help.tableau.com/current/server-linux/ja-jp/remove_tableau.htm)を参照してください。

Tableau Server パッケージの現在の Tableau Server インスタンスをアンインストールすると次の処理が行われます。

- /opt/tableau/tableau\_server 以下のすべてのファイルが削除される。これらは変更されないインストール ファイルです。
- Tableau Server の各種サービスが停止および無効化される
- Tableau Server のすべてのサービスのサービス ファイルは保持される
- データ ファイルはそのまま残る

現在実行中のバージョンの Tableau Server のパッケージを誤ってアンインストールした場合は、この手順に従い、元の状態に戻してください。

実行中の Tableau Server のインスタンスをアンインストールした後に再インストールするには、以下を実行します。

1. 誤ってアンインストールしたバージョンのパッケージを再インストールします。
2. `initialize-tsm` を実行します。

## このセクションの他の記事