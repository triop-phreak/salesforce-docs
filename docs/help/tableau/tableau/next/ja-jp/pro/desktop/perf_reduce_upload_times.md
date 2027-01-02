---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 633dc940b08be6965f8ed066e7066298207eeca643e5ca6a842013c2e5cea9f1
title: アップロード回数の減少
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/pro/desktop/perf_reduce_upload_times.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/ja-jp/perf_reduce_upload_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ca20770062ea938e4f22bc1c90aaced136d826ea74dd1f1d4c90ce56f388b4a
description: Reduce upload times when publishing workbooks to Tableau Server.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# Tableau Server へのアップロード時間の減少

ワークブックを作成してパフォーマンス記録を分析し、速度が最適化されていることを確認しました。これで、ワークブックを Tableau Server にパブリッシュする準備が整いました。常に Tableau Server へのアップロードの回数を減らすことはできるとはかぎりませんが、いくつか留意事項があります。

### パッケージド ワークブックのパブリッシュの回避

ワークブック (.twb ファイル) とデータ ソースを一緒にパッケージドワークブック (.twbx ファイル) としてパブリッシュするのではなく、別々にパブリッシュするのがベスト プラクティスです。このようにしても、一緒にパブリッシュする場合より、ワークブックとデータ ソースの初回アップロードは高速になりませんが、ワークブックの再パブリッシュが高速になり (データ ソースは再パブリッシュする必要がない場合)、新しいワークブックのデータ ソースをオンラインで利用できます。抽出であるデータ ソースについては、自動更新をスケジュール化することもできます。

### 抽出を小さくする

Tableau 抽出については、抽出を小さくすることでアップロードを高速化できます。抽出を作成する場合、次の点を考慮します。

- 使用していないフィールドを抽出から削除する。
- サンプリングおよびフィルターリングにより抽出を小さくする。
- 表示可能なディメンションのデータを集計する。

### 関連項目

[データの抽出](https://help.tableau.com/v0.0/pro/desktop/ja-jp/extracting_data.htm)

[データ ソースのパブリッシュ](https://help.tableau.com/v0.0/pro/desktop/ja-jp/publish_datasources.htm)