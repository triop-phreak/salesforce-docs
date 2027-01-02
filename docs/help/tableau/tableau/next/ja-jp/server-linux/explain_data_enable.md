---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4338523c5cafb75b5acf5f15b89207e90192e575eb61826f8c214bb493c84ebc
title: サイトに対する「データの説明を見る」の無効化または有効化
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/explain_data_enable.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46b441dd756d25adb1d24bde3c1e3d55f71150674e799ecac81278bbc86929ab
description: Disable or enable Explain Data availability for a Tableau site.
products:
  - Tableau Server
  - Tableau Cloud
---
[メイン コンテンツに進む](#main-content)

# サイトに対する「データの説明を見る」の無効化または有効化

既定で「データの説明を見る」はサイトに対して有効になっていますが、Tableau 管理者はそれを無効にすることができます。

1. \[全般\] サイト設定に移動します。
2. (Tableau Server のみ) \[Web 作成\] セクションで、\[Let users edit workbooks in their browser (ユーザーが自分のブラウザーでワークブックを編集するのを許可する)\] を選択します。
3. \[Availability of Explain Data (「データの説明を見る」の可用性)\] セクションで、次のオプションから選択します。
    
    - 有効にすると、適切なパーミッションを持つ Creator と Explorer が 「データの説明を見る」を編集モードで実行できるようになります。表示モードが有効になっている場合、適切な権限を持つすべてのユーザーが「データの説明を見る」を実行できます。
    - 無効にすると、すべてのユーザーが「データの説明を見る」を実行したり、ワークブックの「データの説明を見る」設定にアクセスしたりできなくなります。
4. Tableau Cloud および Tableau Server 2023.3 以降で「データの説明を見る」を使用するには
    
    - \[データ ガイドの可用性\] セクションで、\[表示\] を選択します。データ ガイドの詳細については、「[データ ガイドでダッシュボードを探検する](https://help.tableau.com/v0.0/server-linux/ja-jp/data_guide.htm)」を参照してください。