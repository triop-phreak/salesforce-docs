---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e00fa8a26cf7db44132eedff8e04ccfe8ceb14e6adfbc255342f0c88b4181cc4
title: マルチノード アップグレード -- セットアップの実行
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server/server-upgrade-baseline-multinode-setup.md
canonical_url: https://help.tableau.com/current/server/ja-jp/server-upgrade-baseline-multinode-setup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb8b32ab649f3db813a33fb5193ac4f8030b2ce8a6277316a0fd3abb090099de
description: Run Setup on the initial node during a multi-node Tableau Server upgrade.
---
[メイン コンテンツに進む](#main-content)

# マルチノード アップグレード -- セットアップの実行

## セットアップの実行

1. ローカル管理者グループのメンバーのアカウントで、初期ノードにログオンします。
    
    **注:** Tableau Server で認証に Active Directory/LDAP を使用する場合、ログオン時にドメイン アカウントを使用する必要があります。ローカル管理者アカウントを使用すると、アップグレード スクリプトを実行する際にエラーが発生します。
2. Tableau Server セットアップ プログラムをコピーしたフォルダーに移動し、実行します。これにより、新しいバージョンの Tableau Server が既存の実行中のバージョンと同じ場所にインストールされます。
3. セットアップ プログラムはシステム リソースをチェックし、コンピューターが最小要件と推奨事項を満たしていることを確認します。
4. セットアップ プログラムによって、既存バージョンの場所が表示され、新しいバージョンも同じ場所にインストールされます。インストール場所は変更できません。
5. 最初のノードでインストールが完了すると、セットアップ プログラムの最後のページにアップグレードがまだ完了していないと表示されます。アップグレード スクリプトを実行してアップグレードを完了する必要があります。セットアップ ウィンドウは最初のノードで開いたままにしておき、クラスタ内の他のすべてのノードでインストールを進めます。
    
    **重要:** アップグレード スクリプトを実行する前に、_すべて_のノードに新しいバージョンをインストールする必要があります。新しいバージョンをクラスタにあるすべてのノードにインストールするまで、_アップグレード スクリプトを実行しないでください_。

続けて、「[マルチノード アップグレード -- 各ノードでセットアップを実行する](https://help.tableau.com/current/server/ja-jp/server-upgrade-baseline-multinode-setup-add-nodes.htm)」を行います。