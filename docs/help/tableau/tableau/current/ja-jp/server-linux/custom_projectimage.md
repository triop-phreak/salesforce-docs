---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2c59d7a3fa2c6dd4f7ba5eb95ba8e0955c8b411554f4e99c227fdda49f7c4e8
title: プロジェクト イメージの追加
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/custom_projectimage.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/custom_projectimage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1a3a4c1843f5f56554bf481d88095eab498a2042895666d264f59b1384e8fd7
description: Add a project image thumbnail to help users find projects on Tableau Cloud.
---
[メイン コンテンツに進む](#main-content)

# プロジェクト イメージの追加

Tableau Server で管理するプロジェクトの区別 (およびユーザーによるプロジェクトの検索) に役立つよう、表示される画像をサムネイルに追加できます。イメージは次の要件を満たしている必要があります。

- イメージには HTTPS プロトコルを使用してアクセスできるようにする必要があります。共有ネットワーク ディレクトリおよび関連プロトコル (UNC、SMB、AFP、NFS など) はサポートされていません。プロジェクト イメージの HTTP プロトコルは、Google Chrome でサポートされていません。
- プロジェクトにアクセスするすべてのユーザーに、ターゲット イメージに対する「読み取り専用」以上のパーミッションが必要です。
- イメージは、一般的なインターネット形式 (.jpg、.png、または .gif) にする必要があります。

![プロジェクトが IT、開発、顧客ソリューション、統計に分類されたカスタム探索ページ。](/tableau/current/ja-jp/server-linux/ja-jp/Img/custom_projectimage.png)

## プロジェクト イメージの設定

1. Tableau Server でサイトへサインインします。アクセス権がある \[最上位のプロジェクト\] のリストで、更新するプロジェクトを選択するか、これに移動します。この例では、"Statistics (統計)" プロジェクト フォルダーにイメージを追加します。
    
    子プロジェクトをどこで見つければよいかわからない場合は、\[検索\] ドロップダウン リストを使用し、\[すべてのプロジェクト\] を選択します。
2. \[詳細\] アイコン (i) をクリックし、\[プロジェクトの詳細\] ダイアログ ボックスを開いてから、\[編集\] をクリックします。
    
    ![所有者、作成日、およびプロジェクトの編集、所有者の変更、削除のオプションを表示するプロジェクト詳細ページ。](/tableau/current/ja-jp/server-linux/ja-jp/Img/custom_projectimage_2.png)
3. \[詳細\] フィールドには「Global and US statistics (世界規模および米国の統計)」など、プロジェクトの説明を入力することができます (オプション)。プロジェクトの説明の末尾で、次の構文を使用してイメージの URL を追加します。
    
    `!http://www.example.com/image.png!`
    
    ![プロジェクトの詳細と編集のオプションとともに、世界および米国の統計を表示するプロジェクト詳細ページ。](/tableau/current/ja-jp/server-linux/ja-jp/Img/custom_projectimage_3.png)
    
    \[書式設定のヒントを表示\] を選択して、説明文を書式設定できる方法を確認します。
    
    **注:** プロジェクトの説明に埋め込まれたイメージはサイズ変更や配置を行うことができません。推奨サイズは 300 x 184 ピクセルです。300 x 184 ピクセルではないイメージは、サムネイルの幅に合うように拡大、縮小、またはトリミングできます。さらに、プロジェクトの説明の末尾に追加し、**!** (感嘆符) で囲む必要があります。そのようにしないと、サムネイルとして表示されません。
4. \[保存\] をクリックします。
    
    ![プロジェクトが IT、開発、顧客ソリューション、統計に分類されたカスタム探索ページ。](/tableau/current/ja-jp/server-linux/ja-jp/Img/custom_projectimage_4.png)