---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aca67408e56b8786eac604a32d555b8adc344b8803a87c82cd974502cc1821dc
title: 抽出の .tde から .hyper へのアップグレードについて
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/public/desktop/extracting_upgrade.md
canonical_url: https://help.tableau.com/current/public/desktop/ja-jp/extracting_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 329a08f050223f187009a87d744596aeb161140a3a9a93464a6d0b7caa6303ea
description: Upgrade extracts from the legacy .tde format to the .hyper format.
---
[メイン コンテンツに進む](#main-content)

# .hyper 形式への抽出のアップグレード

Tableau バージョン 2018 では、Tableau 抽出に.`.hyper` 形式を導入し、従来の　`.tde` 形式と置き換えました。`.hyper` 形式は、2018 年以降、Tableau で抽出を作成する際の標準形式となっており、抽出の大部分は.`.hyper` ファイルで作成されます。2023 年初頭から、Tableau は Tableau Cloud および Tableau Public での `.tde` 形式のサポートを終了します。この非推奨化の詳細については、[Tableau コミュニティの投稿](https://community.tableau.com/s/feed/0D54T00001BHiGwSAL)を参照してください。

## .tde ファイルのサポート終了

2023 年以降、Tableau 抽出の `.tde` 形式は非推奨になりました。この形式は 2018 年に `.hyper` 形式に置き換えられましたが、2023 年 3 月までにアップロードされたファイルには引き続き有効です。

- この変更は、2023 年 3 月時点の Tableau Cloud および Tableau Public に対して行われました。
- Tableau Server バージョン 2023.1.0 以降、`.tde` 形式のファイルのアップロードは利用できなくなりました。
- 2024.2 は、.tde ベースのワークブック、データ ソース、ブックマークをサポートする Tableau Desktop の最後のバージョンです。バージョン 2024.3 以降では、.hyper 形式のみがサポートされます。

## Tableau Desktop を使用した .tde 抽出の手動アップグレード

抽出をローカルで管理している場合、Tableau Desktop を使用して、`.tde` 抽出を `.hyper` 抽出に手動でアップグレードすることができます。

**注**: この機能は、Tableau Desktop のバージョン 2024.2 以前でのみ使用できます。

1. Tableau Desktop で、`.tde` 抽出を使用しているワークブックを開きます。
2. \[データ\] メニューから抽出データ ソースを選択し、\[抽出\]、\[アップグレード\] の順に選択します。
3. \[ファイル\]、\[保存\] の順に選択すると、ワークブックが保存され、抽出のアップグレードも完了します。