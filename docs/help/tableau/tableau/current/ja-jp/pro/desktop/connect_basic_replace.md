---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 666c424d9b5e5c892f676475496563db1843ba618cf2fc832249f070bd8b4857
title: データ ソースの置換
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/pro/desktop/connect_basic_replace.md
canonical_url: https://help.tableau.com/current/pro/desktop/ja-jp/connect_basic_replace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 079434be31902aceff03ed2cd9314842dd8a0738ffb5eed4316f7d5a2ed2fe85
description: Replace a workbook's data source in Tableau Desktop by remapping fields to a new source.
products:
  - Tableau Desktop
---
[メイン コンテンツに進む](#main-content)

# データ ソースの置換

**注:** Tableau Cloud または Tableau Server では、データ ソースの置換はサポートされていないため、Tableau Desktop で行う必要があります。

ユーザーは、別のデータ ソースを使ってワークブックやシートを更新できます。データ ソースを置換しても、データ ソースはマージまたは編集されません。データ ソースの置換では、ワークシート内で使用されているフィールドが、新しいデータ ソース内の対応するフィールドへのマッピングのためにリダイレクトされます。ユーザーが_元の_データ ソースで作成したフィールドは、新しいデータ ソースにコピーされます。元のデータ ソースに含まれていないフィールドは、古いデータ ソースを置換する前に、_新しい_データ ソースに手動でコピーして貼り付ける必要があります。古いデータ ソースを置換したときに、フォルダー構造はコピーされません。

2 つのデータ ソースは同一である必要はありませんが、データ ソース間に相違がある場合、ワークブックのシートおよびビューのフィールドに影響を及ぼします。新しいデータ ソースに存在しない (または異なる名前を持つ) フィールド、グループ、セット、および計算フィールドは、\[データ\] ペインから削除されます。フィールド参照を置換して無効なフィールドを修正する方法の詳細については、[データ ソースの編集](https://help.tableau.com/current/pro/desktop/ja-jp/howto_connect.htm)を参照してください。

### データ ソースを置換する

データ ソースを置換するには、次の手順を実行します。

1. _元の_データ ソースに接続するワークブックを開きます。
2. \[データ\] > \[新しいデータ ソース\] を選択して、_新しい_データ ソースに接続します。
3. \[データ ソース\] ページで、表をキャンバスまでドラッグし、データ ソースを設定します (自動的に行われない場合)。
4. シート タブに移動し、\[データ\] > \[データ ソースの置換\] を選択します。
    
    **注:** \[データ ソースの置換\] オプションを使用するには、ビューの中に少なくともフィールドが 1 つ存在する必要があります。
    
    ![データ ソースを管理するためのオプションのドロップダウン メニュー。](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/connect_basic_replace1.png)
5. \[データ ソースの置換\] ダイアログ ボックスで、\[現在\] データ ソースと \[置換\] データ ソースを選択します。
6. (オプション) **\[現在\]** フィールドで、現在のワークシートのみを置換するチェックボックスを選択します。
7. 終了したら、\[OK\] を選択します。

_元の_データ ソースを使用していたすべてのワークシート、ダッシュボード、およびストーリーは、_新しい_データ ソースを使用するように更新されます。変更を元に戻し、元のデータ ソースに戻るには、ツールバーの \[元に戻す\] をクリックします。

**注:** 両方のデータがリレーショナル データ ソースの場合、または両方のデータ ソースがキューブ (多次元) データ ソースの場合にのみデータ ソースを別のデータ ソースと置換できます。Tableau では、Windows のみキューブ データ ソースをサポートしています。

### 1 つのシートのデータ ソースを置換する

1 つのシートのデータ ソースを置換する場合は、\[現在のワークシートのみを置換する\] のチェックボックスをオンにします。

![](/tableau/current/ja-jp/pro/desktop/ja-jp/Img/replace_datasource.png "[現在のワークシートのみを置き換える] のチェックボックスがオンになっている [データ ソースの置換] ダイアログ")

## パブリッシュされたデータ ソース

ユーザーがデータ ソースをワークブックからパブリッシュすると、Tableau Desktop 内の現在のワークブックは、パブリッシュされたデータ ソースに自動的に接続され、ローカルのデータ ソースが閉じられます。データ ソースのパブリッシュの詳細については、「[データ ソースのパブリッシュ](https://help.tableau.com/current/pro/desktop/ja-jp/publish_datasources.htm)」を参照してください。