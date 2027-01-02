---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a4e262a9ddfa46ff99ac9c05636f0ccc6f1f4a6768e5dce748d4b71559383d99
title: API 機能監視の概要
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/api-functional-monitoring/index.md
canonical_url: https://docs.mulesoft.com/jp/api-functional-monitoring/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 413c8feb926a964c63028a31efb353ec164e0c29e5aa9a9ab3f70a3b12626b5d
description: MuleSoft Documentation Site
products:
  - API 機能監視
latest: true
---
# API 機能監視の概要

API 機能監視は、アプリケーションネットワークで使用される公開および非公開 API の品質および信頼性を保証するための Anypoint Platform のコンポーネントです。

開発者やオペレーターは API 機能監視ソリューションを使用して、テスト環境でも本番環境でも、API ライフサイクルの最初から最後まで、API の機能動作およびパフォーマンスの一貫したテストを実行できます。次の作業を行うことができます。

- Anypoint Monitoring UI から、または BAT コマンドラインインターフェース (BAT CLI) を使用して公開 API または非公開 API を監視する
- 監視実行の結果を表示してレポートする

次の画像には、監視が選択されている \[Functional Monitoring (機能監視)\] ページが表示されています。

![選択された監視の詳細が表示されている AFM ページ](/mulesoft/current/ja-jp/api-functional-monitoring/_images/afm-ui-test-versions-and-schedules-new.png)

<table><tbody><tr><td><i class="conum" data-value="1"></i><b>1</b></td><td>選択された監視のテストの期間。</td></tr><tr><td><i class="conum" data-value="2"></i><b>2</b></td><td>すべてのエンドポイントに対するすべてのテストの 1 日あたりの平均応答時間 (ミリ秒)。各棒の色は、テストの各ステップの平均時間の内訳を示しています。棒にマウスポインターを置くと、内訳の詳細が表示されます。</td></tr><tr><td><i class="conum" data-value="3"></i><b>3</b></td><td>スケジュール情報 (次の実行がいつスケジュールされているのか、スケジュール間隔、テストの実行がスケジュールされている場所に関する情報など)。</td></tr><tr><td><i class="conum" data-value="4"></i><b>4</b></td><td>前回の実行に関する詳細 (実行されたメソッドやアサーションなど)。</td></tr><tr><td><i class="conum" data-value="5"></i><b>5</b></td><td>最後の数個の実行の概要リスト。</td></tr><tr><td><i class="conum" data-value="6"></i><b>6</b></td><td>選択された監視にスケジュールを追加するオプション。</td></tr></tbody></table>

## [](#機能監視の概念)機能監視の概念

API 機能監視を使用するために知っておく必要のある概念を次に示します。

### [](#afm-monitors)監視

監視とは、1 つ以上のテストの繰り返しのスケジュールです。監視は、テストスイートとも呼ばれます。

### [](#afm-tests)テスト

監視のテストは、定義されたスケジュールに基づいて実行されます。テストケースはすべてビヘイビア駆動開発 (BDD) 言語 (共通の宣言型の使いやすい動作記述言語) で定義されます。

### [](#afm-bdd)ビヘイビア駆動開発 (BDD) 言語

BDD 言語は、テストを記述するために使用されます。この言語は DataWeave に基づき、「given-when-then」アプローチに従って条件および期待される結果に関して動作を記述します。

### [](#afm-test-suites)テストスイート

「​[監視](#afm-monitors)​」を参照してください。

### [](#afm-schedules)スケジュール

スケジュールは、実行するテストスイートの監視で設定された指定の間隔や期間です。

### [](#afm-bb-testing)ブラックボックステスト

ブラックボックステストでは、入力と出力のみに基づいて、API の全体的な動作およびその全体的な live 連動関係を検証します。これらのテストは、API 内部を理解または変更したり、シミュレーションまたはモッキングしたりせずに行われます。

### [](#afm-wb-testing)ホワイトボックステスト

ホワイトボックステストでは、内部での仕組みを理解するために各 API の動作を検証します。このタイプのテストの一環で、連動関係をモッキングしてシミュレーションします (たとえば、バックエンドシステムなどの API)。

### [](#afm-runtime-monitoring)Runtime Monitoring

実行時監視では、デプロイされた API が本番環境で期待されるパフォーマンスレベル内で稼働することを確認します。実行時監視では、実際の入力、想定される出力、live 連動関係が含まれる動作テストケースが使用されます。

### [](#afm-private-apis)非公開 API

非公開 API は、Anypoint VPC 内部のネットワーク内でのみアクセスできるエンドポイントを使用する API です。

### [](#afm-public-apis)公開 API

公開 API は、公開インターネットに公開されているエンドポイントを使用する API です。公開された場所または非公開の場所で実行されるワーカーによってそのようなエンドポイントのテストが実行されます。

### [](#afm-private-locations)非公開の場所

非公開の場所は、CloudHub 1.0 の環境で実行される Mule アプリケーションです。非公開の場所内でのみアクセスできる API に対してテストを実行できます。非公開の場所の環境には、Anypoint VPC を関連付けることができます。Anypoint VPC の 1 つのインスタンスに複数の非公開の場所を作成できます。

### [](#afm-public-locations)公開された場所

公開された場所は、他の MuleSoft ユーザーと共有するリージョンで、リソースプールとして考えることができます。そのようなリージョンの例として ​`us-east-1`​、​`us-east-2`​、​`eu-central-1`​ などが挙げられます。

## [](#次のステップ)次のステップ

[「API 機能監視入門」](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-getting-started)​に進みます。

## [](#関連情報)関連情報

- [Anypoint Platform の API 機能監視](https://docs.mulesoft.com/jp/api-functional-monitoring/afm-in-anypoint-platform)
- [BAT CLI を使用した API 機能監視](https://docs.mulesoft.com/jp/api-functional-monitoring/bat-top)