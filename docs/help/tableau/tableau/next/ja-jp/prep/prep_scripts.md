---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb215b196f46b443e9f6ee39c10607a111cefd37e2dc41435978186589a7dd90
title: フローでの R および Python スクリプトの使用
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/prep/prep_scripts.md
canonical_url: https://help.tableau.com/v0.0/prep/ja-jp/prep_scripts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6da6e927e667ef463940494e3db86610123c3dbe0e20ed0b09297b118260a1ff
description: Overview about using R and Python scripts in a Tableau Prep flow for advanced operations.
---
[メイン コンテンツに進む](#main-content)

# フローでの R および Python スクリプトの使用

バージョン 2019.3.1 以降、R および Python スクリプトを使用して、より複雑なクリーニング操作を実行したり、予測モデリング データをフローに組み込んだりできます。R または Python スクリプトの手順に従ってデータがフローからインプットとして渡されます。次に、Tableau Prep Builder の機能および関数を使用してクリーニングを継続できる出力データとして返されます。

**注**: フローのインプット ステップとしてスクリプトに接続する動作はまだサポートされていません。また、Tableau Cloud に作成またはパブリッシュされたフローに対しても、スクリプト ステップはまだサポートされていません。

![Tableau Prep でスクリプトを追加するステップ。](/tableau/next/ja-jp/prep/ja-jp/Img/prep_script_step2.png)

Rserve サーバーまたは Tableau Python (TabPy) サーバーを構成し、フローにスクリプト ステップを追加します。Tableau Prep は、Rserve サーバーに R 用のデータ、Tableau Python サーバー (TabPy) に Python 用のデータを渡し、結果のデータをテーブル形式でフローに返します。引き続き結果にクリーニング操作を適用し、分析用に出力を生成できます。

スクリプトを作成するときは、関数の引数としてデータ フレームを指定する関数を含める必要があります。入力した内容と異なるフィールドを返す場合は、出力とデータ型を定義するスクリプトに getOutputSchema 関数を含める必要があります。この関数を含めないと、出力は入力データのフィールドを使用します。

スクリプト ステップを含む Tableau Server (バージョン 2020.4.1 以降) でフローを作成または編集する場合、スクリプト ステップを実行する Rserve サーバーまたは TabPy サーバーに Tableau Server が接続している必要があります。フローで使用する R または Python を構成する方法およびスクリプトの作成方法に関する詳細については、[フローでの Python スクリプトの使用](https://help.tableau.com/v0.0/prep/ja-jp/prep_scripts_TabPy.htm)または[フローでの R (Rserve) スクリプトの使用](https://help.tableau.com/v0.0/prep/ja-jp/prep_scripts._R.htm)を参照してください。

フローのデバッグでお困りですか? \[ヘルプ\] の \[設定とパフォーマンス\] メニューから \[クエリ ログを有効にする\] をオンにしてみてください。詳細については、[「クエリ ログを有効にする」](https://help.tableau.com/current/prep/en-us/prep_troubleshoot.htm#enable-query-logging)を参照してください。

## このセクションの他の記事