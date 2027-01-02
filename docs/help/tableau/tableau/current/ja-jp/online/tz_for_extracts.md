---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59b193ef736d8e03b9040787abdd2c05ec46c8320a76cec7a55e7e744c06627a
title: サイトのタイム ゾーンを抽出用に設定する
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/online/tz_for_extracts.md
canonical_url: https://help.tableau.com/current/online/ja-jp/tz_for_extracts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22b59e6d4813c628b796800a817df1c8f77cb3d9cf395aca46a1eabb4d25d738
description: Set the site time zone for extract-based data sources on Tableau Cloud.
products:
  - Tableau Cloud
  - Tableau Server
---
[メイン コンテンツに進む](#main-content)

# 時刻設定の変更

Tableau Cloud を使用するときは、時刻に関する 2 つの設定を行う必要がある場合があります。

## サイトのタイム ゾーンを抽出用に設定する

サイトでは、抽出ベースのデータ ソースの既定タイム ゾーンは、協定世界時 (UTC) です。サイト 管理者は、別のタイム ゾーンを設定できます。

抽出のためにサイトのタイム ゾーンを設定するには次を実行します。

1. Tableau に管理者としてサインインします。
2. 設定するサイト上で、\[`Settings`\] をクリックします。
3. \[`Site Time Zone for Extracts`\] セクションで、タイム ゾーンを選択して \[`Save`\] をクリックします。

計算フィールドでは、NOW() や TODAY() などの関数がタイムゾーンを調べています。抽出の詳細については、Tableau Desktop ヘルプの[「データの抽出」](https://help.tableau.com/current/pro/desktop/ja-jp/extracting_data.htm)を参照してください。

タイム ゾーン設定は、抽出ベースのデータ ソースに使用されるだけでなく、内部抽出にも影響します。たとえば、Tableau がテキスト ファイルなどのファイルベースのデータ ソースに接続すると、抽出が内部で自動的に作成されます。Tableau は、自動的に作成された内部抽出を使用して異なるソースからデータを統合します。

タイム ゾーンの設定は、相対日付フィルターのラベルの表示方法にも影響します。

**注:** ブラウザーでワークブックを表示すると、相対日付フィルターのラベル (「過去 7 日間」など) は、ご利用の地域のタイム ゾーンを使用して表示されます。ただし、エクスポートされたファイル (\[ダウンロード\] > \[画像\] または \[ダウンロード\] > \[PDF\]) は Tableau Cloud ポッド上で表示され、そこではポッドのタイム ゾーンが使用されます。これにより、エクスポートされたフィルターのラベルがブラウザーの表示と最大 1 日異なる可能性があります。これはラベルのテキストにのみ影響し、参照元データは正確なままです。ブラウザーとエクスポートされたビューの間でラベルの表示を一貫させるには、**\[日付の範囲\]** の代わりに、固定の開始日と終了日を使用してフィルタリングします。

## コンピューターの時計を UTC と同期する

Tableau Cloud サイト全体に表示されるタイムスタンプは、ご利用のサイトが展開されているポッドの協定世界時 (UTC) で表示されます。ご利用のコンピューターの時刻がサイトの時刻と一致するようにするには、次のいずれかの方法で、コンピューターのシステム時計を UTC に同期させます。

- ご利用のコンピューターが Amazon Web Services (AWS) に展開されている場合は、AWS Web サイトのブログ投稿[「Amazon 時刻同期サービスを使用した時刻の調整」](https://aws.amazon.com/blogs/aws/keeping-time-with-amazon-time-sync-service/)で説明されているように、ネットワーク タイム プロトコル (NTP) のソースを使用してコンピューターのシステム クロックを同期できます。
- ご利用のコンピューターが AWS 以外に展開されている場合は、米国国立標準技術研究所 (NIST) の Web サイトの[「Set your computer clock via the Internet using tools built into the operating system (OS に組み込まれたツールを使って、インターネット経由でコンピューターの時計を設定する)」](https://www.nist.gov/pml/time-and-frequency-division/time-distribution/internet-time-service-its)で説明されているように、NIST のタイム サーバーのいずれかを使用して、コンピューターのシステム クロックを同期できます。