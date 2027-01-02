---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 206664eaf1ea3c9d5308c8b8b91a10ba1e6f73bb635e6973aad434d6bf393c43
title: 言語とロケール
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/public/desktop/workbook_language.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/ja-jp/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 07969cea1614b6007f458842e604318ade2c989f0f18a914bcb1453a3aaf70e5
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# 言語とロケール

日付および数値の書式設定を構成するには、\[ファイル\] > \[ワークブック ロケール\] の順に選択します。デフォルトでは、ロケールが \[自動\] に設定されています。これにより、ワークブックを開いたときのロケールが使用されます。これは、さまざまな言語で閲覧されるワークブックを作成していて、日付や数値を各言語に合わせて更新したい場合に役立ちます。特定のロケールを選択すると、誰が開いてもワークブックは変更されないようになります。

Tableau ではワークブック ロケールを決定するために、以下の項目を順番にチェックします。

1. ワークブック ロケール (明示的な設定)
2. Windows のロケールまたは Mac の言語
3. Tableau の言語

上記のいずれも設定されていない場合、ワークブックのロケールはデフォルトで英語になります。

## 曜日の並べ替え

ワークブックのロケールを設定して、Tableau が正しい時系列で曜日を並べ替えることができるようにする必要があります。そうでない場合、Tableau はアルファベット順に曜日の名前を並べ替えます。ロケールが適切であれば、手動で曜日を並べ替えることができます。[視覚化内でのデータの並べ替え](https://help.tableau.com/v0.0/public/desktop/ja-jp/sortgroup_sorting_computed_howto.htm)を参照してください。