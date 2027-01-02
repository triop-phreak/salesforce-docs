---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4d8d40868fd2642ac728d21f74dc991cd05e9c94c45a571ef04d4b04ebb5587c
title: Business Process Performance
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/dashboard-widgets-businessprocesperformance.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/dashboard-widgets-businessprocesperformance
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 3cd7467f0238e029a13f247c8a811a430cff34db812d81612de0b316f33d27e1
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# Business Process Performance

**Business Process Performance**​ ウィジェットは、分析期間中にプロセスが実行された頻度と、実行に要した平均時間を表示します。

このウィジェットが表示する実行回数と平均実行時間には、正常に完了したプロセスのみが含まれます。

## [](#データ表現)データ表現

プロセスはリストで表示されます。

### [](#すべてのプロセスのビジネスプロセスパフォーマンスリストの列)すべてのプロセスのビジネスプロセスパフォーマンスリストの列

#### [](#process-プロセス)Process (プロセス)

プロセスの名前。

プロセスの名前をクリックすると、個別のプロセス実行の詳細が表示されます。

#### [](#execution-count-実行回数)Execution Count (実行回数)

指定された期間内にプロセスが正常に実行された回数。

#### [](#average-runtime-平均実行時間)Average Runtime (平均実行時間)

指定された期間内に正常に実行されたプロセスの平均実行時間。

## [](#設定)設定

このウィジェットは設定できません。

個別プロセスの ​**\[Business Process Performance (ビジネスプロセスパフォーマンス)\]**​ リストの並び替えと検索条件のオプションを使用して、関連性の高い情報を強調表示してください。

## [](#ドリルダウン)ドリルダウン

プロセスの名前をクリックすると、このプロセスの個別の実行の詳細が表示されます。

### [](#個別プロセスのビジネスプロセスパフォーマンスリストのデータ表現)個別プロセスのビジネスプロセスパフォーマンスリストのデータ表現

プロセスの実行はリストで表示されます。

### [](#個別プロセスのビジネスプロセスパフォーマンスリストの列)個別プロセスのビジネスプロセスパフォーマンスリストの列

#### [](#bot-ボット)Bot (ボット)

プロセスを正常に実行したボットの名前。

#### [](#configuration-設定)Configuration (設定)

正常な実行で使用された設定の名前。

#### [](#type-種別)Type (種別)

プロセス実行の種別。

##### [](#test-テスト)Test (テスト)

プロセスはテストフェーズで実行されました。

##### [](#productive-本番)Productive (本番)

プロセスは本番フェーズで実行されました。

#### [](#start-time-開始時刻)Start Time (開始時刻)

プロセスの実行開始時のタイムスタンプ。

#### [](#end-time-終了時刻)End Time (終了時刻)

プロセスの実行終了時のタイムスタンプ。

#### [](#duration-所要時間)Duration (所要時間)

プロセスの実行に要した時間。

#### [](#結果)結果

プロセスの実行結果。

##### [](#success-成功)Success (成功)

プロセスは正常に実行されました。