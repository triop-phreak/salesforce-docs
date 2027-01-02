---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 12206df15a6f35524d6f814e3e4380cc7a3105d2820c90c1cb7d4b0ec7573a66
title: Anypoint Monitoring の API 機能監視
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-functional-monitoring/afm-in-anypoint-platform.md
canonical_url: https://docs.mulesoft.com/jp/api-functional-monitoring/afm-in-anypoint-platform
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d28e1b8f1e7889dde28ab5f068aa053a2601e3831e25a93fb7f47080476ea2f1
description: MuleSoft Documentation Site
products:
  - API 機能監視
latest: true
---
# Anypoint Monitoring の API 機能監視

API 機能監視を使用すると、エンドポイントで API リソースに送信された要求への応答を監視できます。Anypoint Monitoring の ​**\[Functional Monitoring (機能監視)\]**​ セクションにアクセスして、API を監視します。このセクションは、Anypoint Platform のホームページから選択できます。

**\[Functional Monitoring (機能監視)\]**​ セクションには、監視を作成および編集するためのツールが含まれています。さらに、ビヘイビア駆動開発 (BDD) 言語である BAT で記述されたカスタムテストスイートをアップロードできます。

次の画像は、監視のコンポーネントを示しています。

![afm ui overview a new](/mulesoft/current/ja-jp/api-functional-monitoring/_images/afm-ui-overview-a-new.png)

監視には、テストおよびテストを実行する 1 つ以上のスケジュールが含まれます。

監視テストには以下が含まれます。

- 検証するエンドポイント
- エンドポイントで検証する省略可能なアサーション (たとえば、状況コード 200)
- エンドポイントに要求を送信するときに含める省略可能な HTTP ヘッダー
- テストレポートの送信に使用される、SumoLogic や Slack などの省略可能なツール

監視テストスケジュールには次の情報が含まれます。

- テストを実行する場所
    
    公開された場所または非公開の場所のいずれかになります。詳細は、​[「公開 API のエンドポイントの監視」](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-monitoring-public-apis)​および​[「非公開 API のエンドポイントの監視」](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-monitoring-private-apis)​を参照してください。
- テスト間の時間間隔

次の画像には、監視が選択されている \[Functional Monitoring (機能監視)\] ページが表示されています。

![選択された監視の詳細が表示されている AFM ページ](/mulesoft/current/ja-jp/api-functional-monitoring/_images/afm-ui-test-versions-and-schedules-new.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>選択された監視のテストの期間。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>すべてのエンドポイントに対するすべてのテストの 1 日あたりの平均応答時間 (ミリ秒)。各棒の色は、テストの各ステップの平均時間の内訳を示しています。棒にマウスポインターを置くと、内訳の詳細が表示されます。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td>スケジュール情報 (次の実行がいつスケジュールされているのか、スケジュール間隔、テストの実行がスケジュールされている場所に関する情報など)。</td></tr><tr><td><i class="conum" data-value="4"></i><b>4</b></td><td>前回の実行に関する詳細 (実行されたメソッドやアサーションなど)。</td></tr><tr><td><i class="conum" data-value="5"></i><b>5</b></td><td>最後の数個の実行の概要リスト。</td></tr><tr><td><i class="conum" data-value="6"></i><b>6</b></td><td>選択された監視にスケジュールを追加するオプション。</td></tr></tbody></table>

棒グラフは、すべてのエンドポイントに対するすべてのテストの 1 日あたりの平均応答時間 (ミリ秒) を示しています。各棒の色は、テストの各ステップの平均時間を示しています。棒にマウスポインターを置くと、詳細が表示されます。

## [](#関連情報)関連情報

- [監視の作成](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-create-monitor)
- [監視のアップロード](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-upload-monitor)