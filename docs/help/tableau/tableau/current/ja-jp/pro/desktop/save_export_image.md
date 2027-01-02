---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad44991bd5600bb331c3beaa924cee4d6a1c51a56931c8645e2f68711214a167
title: Tableau Desktop から別のアプリケーションへのビューのエクスポート
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/save_export_image.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/save_export_image.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf161e6ba71630d85b9e2b0bd4ccf356efcbefbe172bfc31d0099ab202925e5e
description: Export views from Tableau Desktop as images, PowerPoint, or PDF.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Tableau Desktop から別のアプリケーションへのビューのエクスポート

ビューやワークブックを Tableau Desktop からプレゼンテーション、レポート、Web ページにエクスポートする方法はいくつかあります。

**注:** Tableau Cloud や Tableau Server を使用している場合は、[ビューとワークブックのダウンロード](https://help.tableau.com/current/pro/desktop/ja-jp/export.htm)と[ビューの PNG、PDF、CSV へのリンク](https://help.tableau.com/current/pro/desktop/ja-jp/link_view.htm)を参照してください。

## ビューを画像としてコピー

個々のビューを画像としてコピーし、Microsoft Word や Excel などの別のアプリケーションにすばやく貼り付けることができます。Mac で Tableau Desktop を使用している場合は、TIFF (Tagged Image File Format) 形式で画像がクリップボードにコピーされます。Windows では、BMP (ビットマップ) 形式で画像がコピーされます。

1. \[ワークシート\] > \[コピー\] > \[イメージ\] を選択します。
2. \[イメージのコピー\] ダイアログ ボックスで、画像に含める要素を選択します。ビューに凡例が含まれている場合は、\[イメージのオプション\] で凡例のレイアウトを選択します。
3. \[コピー\] をクリックします。
4. ターゲット アプリケーションを開き、クリップボードから画像を貼り付けます。

## イメージ ファイルとしてのビューのエクスポート

再利用できるイメージ ファイルを作成するには、ビューをコピーするのではなく、エクスポートします。macOS または Windows では、BMP、JPEG、PNG、または SVG の画像ファイル形式を選択できます。ただし、SVG では、Tableau フォント (Tableau Regular、Tableau Semibold など) が類似したフォントに置き換えられます。

1. \[ワークシート\]、\[エクスポート\]、\[イメージ\] の順に選択します。
2. \[イメージのエクスポート\] ダイアログ ボックスで、画像に含める要素を選択します。ビューに凡例が含まれている場合は、\[イメージのオプション\] で凡例のレイアウトを選択します。
3. \[保存\] をクリックします。
4. \[イメージの保存\] ダイアログ ボックスで、ファイルの場所、名前、形式を指定します。\[保存\] をクリックします。

## PowerPoint プレゼンテーションとしてエクスポート

ワークブックを Microsoft PowerPoint 形式にエクスポートすると、選択したシートは別々のスライド上で静的な PNG 画像になります。ストーリー シートをエクスポートする場合、すべてのストーリー ポイントが個別のスライドとしてエクスポートされます。エクスポートされたプレゼンテーションには Tableau で現在適用されているすべてのフィルターが反映されます。

**ヒント:** ダッシュボードを PowerPoint 用に最適化するには、\[ダッシュボード\] タブで、\[**サイズ**\] > \[固定サイズ\] > **\[PowerPoint (1600 x 900)\]** を選択します。

ワークブックを PowerPoint にエクスポートするには、次を実行します。

1. **\[ファイル\]** > **\[PowerPoint 形式でエクスポート\]** を選択します。
2. プレゼンテーションに含めるシートを選択します(非表示のシートを含めることもできます)。
    
    エクスポートした PowerPoint ファイルにはワークブックのファイル名が反映され、タイトル スライドにはワークブック名とファイルが生成された日付が示されます。

**ヒント**: 個々の シートのタイトル、ビュー、凡例、キャプションを表示したり非表示にしたりするには、\[**ファイル**\] > \[**ページ設定**\] を選択します(\[表示\] セクションのこれらのオプションは、ダッシュボードでは使用できません)。

## PDF へのエクスポート

Tableau フォントを埋め込むベクトルベースのファイルを作成するには、PDF に出力します。\[ファイル\] > \[ページ設定\] ダイアログを使用してページ要素のレイアウトをカスタマイズし、\[ファイル\] > \[PDF に出力\] を選択します。詳細な手順については、[Tableau Desktop でのビューの出力](https://help.tableau.com/current/pro/desktop/ja-jp/printing.htm)を参照してください。