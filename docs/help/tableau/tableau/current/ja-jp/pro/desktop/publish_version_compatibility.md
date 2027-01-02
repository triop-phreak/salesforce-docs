---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48db1939163b051f9c9a473d8d92bbc7013b31383e325cd9e7416333cbd4205b
title: 旧バージョンでワークブックの互換性があるようにする
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/publish_version_compatibility.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/publish_version_compatibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80470c64ef53e80100186c5000e5502a1aaba6c70bf9bb32136a276ed629bbfd
description: Make workbooks compatible with older versions of Tableau by downgrading them.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# 旧バージョンでワークブックの互換性があるようにする

ワークブックをダウングレードして、古いバージョンの Tableau 製品を使用しているユーザーと共有することができます。

**重要:** ワークブックを旧バージョンにダウングレードする場合、旧バージョンで利用できない特徴や機能は互換性のために削除されます。さらに、新しいバージョンで作成された計算フィールドで旧バージョンでは使用できない関数を使用している場合は、バージョンをダウングレードする際にそのフィールドを手動で修正または削除する必要があります。

## Tableau Desktop で以前のバージョンにエクスポートする

1. Tableau Desktop で、\[ファイル\] > \[バージョン名を付けてエクスポート\] を選択し、ダウングレード後のバージョンを選択します。(エクスポートできる最も古いバージョンは、Tableau Desktop 10.5 です。)

![使用可能なエクスポート バージョンが表示された \[バージョン名を付けてエクスポート\] ドロップダウン メニュー](Img/export_as.png)

3. ワークブックを \[マイ Tableau リポジトリ\] や選択したフォルダーに保存します。

## Tableau Server へのパブリッシュ時にワークブックをダウングレードする

新しいバージョンの Tableau Desktop を古いバージョンの Tableau Server で使用している場合、\[サーバー\] > \[ワークブックのパブリッシュ\] を選択すると古いバージョンの Tableau Server にダウングレードできます。パブリッシュ時にワークブックがダウングレードされることを示す警告メッセージが表示されます。

![警告付きの \[Tableau Server にワークブックをパブリッシュ\] ダイアログ: 「サーバーが Tableau Desktop のコピーよりも古いバージョンを実行しています。ワークブックがダウングレードされるため、一部の機能が失われる可能性があります。すべてのデータ ソースをワークブックに埋め込む必要があります。」](Img/downgrade_workbook.png)

その後Tableau Desktop の新しいバージョンでダウングレードされたワークブックを開くと、下記に示すメッセージが表示されます。ワークブックがダウングレードされた場合は、削除された機能を再度追加する必要が生じる可能性があります。

![警告メッセージ: ワークブックは、保存時にバージョン 10.3 からバージョン 10.4 にアップグレードされます。アップグレードされたファイルは、以前のバージョンのアプリケーションでは読み取ることができません。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/downgrade_workbook_upgrade.png)

**注:** データ ソースは、パブリッシュ中はダウングレードされません。

## Tableau Cloud や Tableau Server で古いバージョンをダウンロードする

Tableau Cloud や Tableau Server を使用している場合、ワークブックをダウンロードして古いバージョンの Tableau Desktop で開くことができます。

1. 使用している Tableau Desktop のバージョンを確認するには、トップ メニューから \[ヘルプ\] > \[Tableau について\] を選択します。
    
    ![\[Tableauについて\] が選択された Tableau Desktop ヘルプ メニュー](Img/Desktop_AboutTableau.png)
2. Tableau Server や Tableau Cloud で、ダウンロードしたいビューを開きます。
3. **\[ダウンロード\]** ボタンをクリックし、**\[Tableau ワークブック\]** をクリックします。
4. エクスポートするバージョンを選択します。(ダウンロードできる最も古いバージョンは、Tableau Desktop 10.5 です。)

詳細については、「[ビューとワークブックのダウンロード](https://help.tableau.com/current/pro/desktop/ja-jp/export.htm)」を参照してください。

## 互換性に関する追加リソース

Tableau 展開ガイドの[「バージョン間でワークブックの互換性を確立する」](https://help.tableau.com/current/desktopdeploy/ja-jp/desktop_deploy_compatibility.htm)を参照して、さまざまなバージョンの Tableau 製品がどのように相互作用するかについて詳しく学習します。