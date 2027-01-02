---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 782c5e8b586d31d594cd0b6305294187f7eecd083f4048cf36ec8e57397c53dc
title: Analysis Packages
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/dashboard-widgets-analysispackages.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/dashboard-widgets-analysispackages
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6dd3934726545788b9836b38f5c53034d0f438e9381f94263801b09fbf1afe23
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# Analysis Packages

**Analysis Packages**​ ウィジェットは、分析期間中に収集されたすべての RPA Bot の分析パッケージ数を表示します。

**分析パッケージ**​には、種別が​**アクティビティ**​である個別のプロセス要素の実行順序に関するデータが含まれます。

通常は、エラーが発生した場合にのみ​**分析パッケージ**​が作成されます。

**RPA Bot Configurator**​ で ​**\[Analysis Package on OK (OK 時の分析パッケージ)\]**​ がアクティブ化されている場合、ボットは実行ごとに分析パッケージを作成します。

## [](#データ表現)データ表現

分析パッケージ数はリンクとして表示されます。

## [](#設定)設定

このウィジェットは設定できません。

**\[Analysis Packages (分析パッケージ)\]**​ リストの並び替えと検索条件のオプションを使用して、関連性の高い情報を強調表示してください。

## [](#ドリルダウン)ドリルダウン

収集されたすべての分析パッケージの数をクリックすると、すべての分析パッケージの個別リストが表示されます。

### [](#分析パッケージのデータ表現)分析パッケージのデータ表現

分析パッケージはリストで表示されます。

### [](#analysis-packages-分析パッケージ-リストの列)**\[Analysis Packages (分析パッケージ)\]**​ リストの列

#### [](#process-プロセス)Process (プロセス)

プロセスの名前。

#### [](#bot-ボット)Bot (ボット)

プロセスの設定を実行した RPA Bot の名前。

#### [](#configuration-設定)Configuration (設定)

プロセスが実行された設定の名前。

#### [](#category-カテゴリ)Category (カテゴリ)

プロセスが属するカテゴリ。

#### [](#type-種別)Type (種別)

分析パッケージが属するワークフローの種別。

##### [](#activity-アクティビティ)Activity (アクティビティ)

アクティビティワークフロー。

#### [](#run-type-実行種別)Run Type (実行種別)

プロセス実行の種別。

##### [](#test-テスト)Test (テスト)

プロセスはテストフェーズで実行されました。

##### [](#productive-本番)Productive (本番)

プロセスは本番フェーズで実行されました。

#### [](#start-time-開始時刻)Start Time (開始時刻)

アクティビティの実行開始時のタイムスタンプ。

#### [](#end-time-終了時刻)End Time (終了時刻)

アクティビティの実行終了時のタイムスタンプ。

#### [](#duration-所要時間)Duration (所要時間)

アクティビティの実行に要した時間。

#### [](#result-結果)Result (結果)

プロセスの実行結果。

##### [](#triggered-トリガー)Triggered (トリガー)

トリガーワークフローが正常に実行されましたが、保留中のタスクはありませんでした。

##### [](#success-成功)Success (成功)

アクティビティワークフローは正常に実行されました。

##### [](#execution-failure-実行失敗)Execution Failure (実行失敗)

ワークフローの実行中にエラーが発生しました。

#### [](#download-ダウンロード)Download (ダウンロード)

分析パッケージが作成された場合は、​**\[Download (ダウンロード)\]**​ アイコンをクリックしてダウンロードできます。