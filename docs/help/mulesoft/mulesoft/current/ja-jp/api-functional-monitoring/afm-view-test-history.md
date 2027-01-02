---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b8185d6cf2807d3554bfc9cba0033ad70b51bd366d1cbbf4feaa49e652ed74aa
title: テストの履歴の表示
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-functional-monitoring/afm-view-test-history.md
canonical_url: https://docs.mulesoft.com/jp/api-functional-monitoring/afm-view-test-history
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0f6c49e8f8ab9ecc3f8ad8436c120efa2e82714a8117934adb202ea56ceb4bca
description: MuleSoft Documentation Site
products:
  - API 機能監視
latest: true
---
# テストの履歴の表示

過去のテスト実行の詳細を表示できます。

## [](#テストの履歴の表示)テストの履歴の表示

1. テスト結果を表示する監視を選択します。
2. 最近のテストの実行のリストを表示するには、​**\[View Monitor History (監視の履歴を表示)\]**​ (​![afm ui history button](/mulesoft/current/ja-jp/api-functional-monitoring/_images/afm-ui-history-button.png)​) をクリックします。
    
    テストの ​**\[History (履歴)\]**​ ページが開きます。このページには、各実行の状況とそれに関連する次の統計が表示されます。
    
    - テストされたエンドポイントの総数から渡されたエンドポイントの数
    - 実行の継続時間
    - 実行に関連付けられている設定
    - テストが実行されたタイミング
    - テストが実行された場所
3. 実行をクリックすると、テストされた各エンドポイントの追加情報が表示されます。
    
    - テストの状況
    - テストが実行されてからの時間
    - 要求の種別
    - 要求のヘッダー
    - 応答のヘッダー
    - テストアサーションの結果

## [](#テストの履歴のダウンロード)テストの履歴のダウンロード

すべての実行情報が含まれる ​`result.json`​ ファイルをダウンロードできます。