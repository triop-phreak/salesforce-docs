---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 845c7e56d2dd17ee5ce031a9de19c1e78c8825f129eea815f18d0a9527a22edb
title: カスタム日付
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/dates_custom.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/dates_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b63999b044c016780ab644485823e519a3e9755c9c14ae5f85fa09583fda2bd
description: Create custom dates using DATEPART or DATETRUNC to work at a specific date level.
products:
  - Tableau Desktop
  - Tableau Public
---
[メイン コンテンツに進む](#main-content)

# カスタム日付

カスタム日付は、常に特定のレベルで日付を使用する場合や、ビニングされた、または切り捨てられた日付に依存する計算を作成する場合に便利です。

カスタム日付は、\[データ\] ペインで作成するか、`DATEPART` または `DATETRUNC` 関数を使用して計算を記述することにより作成できます。

1. \[データ\] ペインで日付フィールドを右クリック (Mac では Control を押しながらクリック) し、\[作成\]、\[カスタム日付の作成\] の順に選択します。
2. \[詳細\] リストから、表示するレベルを選択します。
3. カスタム日付を不連続 (\[日付部分\]) にするか、連続 (\[日付値\]) にするかを指定します。
    
    ![四半期ごとに詳細を表示するオプションを備えたカスタム日付フィルターを作成するためのインターフェイス。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/customdate1.png)
4. オプション: フィールドに独自の名前を入力します。
5. 完了したら、\[OK\] をクリックします。

このように作成されたカスタム日付は、\[データ\] ペインに新しいフィールドとして表示されます。

## 例 - 列ヘッダーの書式を「月、日、年」に設定します

この例では、サンプル - スーパーストア データ ソースを使用します。

1. \[列\] に \[オーダー日\] をドラッグします。
2. \[行\] に \[売上\] をドラッグします。
3. \[列\] シェルフ上の \[オーダー日\] を右クリックし、\[詳細\]、\[カスタム\] の順に選択します。
4. \[カスタム日付\] ダイアログ ボックスで、\[詳細\] ドロップダウン リストから \[月 / 日 /年\] を選択します。

ビューの列ヘッダーが正しい形式で表示されるようになりました。

![2011 年 1 月 4 日から 2011 年 2 月 2 日までの売上動向を示す折れ線グラフ。](/tableau/current/ja-jp/public/desktop/ja-jp/Img/month_day_year.png)