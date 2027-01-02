---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fff69abe38e9ffe60a264c169128814a986e0ca72bd2de47a4f31fce1f7bb425
title: CSV ファイルへのアプリケーションデータのエクスポート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/monitoring/export-app-data-to-csv.md
canonical_url: https://docs.mulesoft.com/jp/monitoring/export-app-data-to-csv
source_site: docs.mulesoft.com
content_type: documentation
content_hash: ba8964dba56369541ce06cb059464232a7c65cd85d58959f835a11dcbcb84962
description: MuleSoft Documentation Site
products:
  - 監視
latest: true
---
# CSV ファイルへのアプリケーションデータのエクスポート

組み込みダッシュボードとカスタムダッシュボードで、アプリケーションデータを CSV ファイルにエクスポートし、そのファイルを他のアプリケーションで使用できます。データエクスポートは個々のチャートレベルで機能するため、指定したチャートのデータのみがエクスポートされます。ダッシュボードに検索条件を適用すると、エクスポートされたデータには設定した検索条件を満たすデータのみが含まれます。たとえば、期間検索条件を適用した場合、その期間のデータのみがエクスポートされます。

1. [Anypoint Monitoring コンテンツへのアクセス権限](https://docs.mulesoft.com/jp/monitoring/am-permissions)​を持つユーザーアカウントを使用して Anypoint Platform にログインします。
2. **\[Anypoint Monitoring\]**​ に移動します。
3. \[Anypoint Monitoring\] サイドバーから、​**\[Built-in dashboards (組み込みダッシュボード)\]**​ または ​**\[Custom dashboards (カスタムダッシュボード)\]**​ をクリックします。
4. データをダウンロードするアプリケーションを選択します。
5. ダウンロードするデータの時間範囲を指定します。
6. ダウンロードするデータが含まれるチャートで、​![](/mulesoft/current/ja-jp/monitoring/_images/more-menu-vert-ellipsis.png)​ (​**\[More (その他)\] メニュー**​) をクリックし、​**\[Export CSV (CSV をエクスポート)\]**​ を選択します。
7. **\[Export CSV (CSV をエクスポート)\]**​ ダイアログで、データの形式設定方法を指定します。  
    
    - **\[Mode (モード)\]**​ で、データの形式を選択します。
        
        - **\[Series as rows (系列を行にする)\]**​ を選択するとデータが CSV ファイルの行として形式設定されます。
        - **\[Series as columns (系列を列にする)\]**​ を選択するとデータが CSV ファイルの列として形式設定されます。
    - **\[Date Time Format (日時形式)\]**​ で、値を入力して日付形式を次のように指定します。  
        `YYYY-MM-DDTHH:mm:ssZ`
8. **\[Export (エクスポート)\]**​ をクリックします。
    
    CSV ファイルがブラウザーで自動的にダウンロードされます。