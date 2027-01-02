---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: f82d8e14e13c218487b4741493cc75991c495c354f3a9524fc1a1cec6c74ce02
title: 分析パッケージを使用した問題の分析
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.3/analyzing-problems-with-analysis-packages.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.3/analyzing-problems-with-analysis-packages
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 39e39d62d6a023d398376fea50352e6933462857aa30f4d021e40279c4777e7b
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.3"
latest: false
---
# 分析パッケージを使用した問題の分析

RPA Builder でローカルで実行されたビジネスプロセスを RPA Manager にアップロードし、そのビジネスプロセスをテストフェーズに移動して RPA Bot で実行し、長期テストを開始できます。本番フェーズでビジネスプロセスを使用する前に、少なくとも 3 日間テストを実行します。メニューの実行にエラーが含まれる場合、ダウンロード可能な分析パッケージが RPA Manager によって生成されます。

分析パッケージでは、ワークフローをローカルで実行した場合と同じ形式で実行に関する詳細情報が提供されます。この情報を使用して、エラーを修正します。エラーまたは警告の原因となった要素は、展開可能な赤または黄色のフレームでマークされます。このフレームには、実行結果に関する詳細情報が含まれます。分析パッケージを使用して、失敗したワークフローの実行ごとにエラーを理解して修正します。同じエラーが繰り返し発生する場合は、エラーを修正し、結果の収集を再度開始します。

## [](#分析パッケージをダウンロードする)分析パッケージをダウンロードする

エラーをスローするワークフローの分析パッケージをダウンロードする手順は、次のとおりです。

1. RPA Manager で ​**\[Process Management (プロセス管理)\]**​ モジュールを開きます。
2. 分析パッケージのダウンロードの対象であるプロセスを開きます。
3. テストを開始し、テストが完了するまで数分待ちます。
    
    使用可能なテストプランがない場合は、​**\[Create new test plan (新しいテストプランを作成)\]**​ をクリックし、手順に従ってテストプランを作成します。
4. **\[Update (更新)\]**​ をクリックして、テストの実行結果を更新します。
5. **\[Failure (失敗)\]**​ 列で結果数をクリックします。
    
    ![「Failure (失敗)」 が表示されている 「Test Results (テスト結果)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/test-plan-error.png)
    
    エラーがない場合、​**\[Failure (失敗)\]**​ 列には ​`0`​ 件の結果が表示され、ダウンロードできる分析パッケージはありません。
6. **\[Download (ダウンロード)\]**​ ボタンをクリックします。
    
    ![「Process Run Results (プロセスの実行結果)」 ウィンドウと 「Download Analysis Package (分析パッケージをダウンロード)」 ボタン](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/download-analysis-package.png)

## [](#分析パッケージを読み込む)分析パッケージを読み込む

分析パッケージを読み込む手順は、次のとおりです。

1. RPA Builder でワークフローを開き、ワークベンチメニューを表示します。
2. ワークベンチメニューで ​**\[Tools (ツール)\]**​ をクリックします。
3. **\[Load Analysis Package (分析パッケージを読み込み)\]**​ をクリックし、分析パッケージファイルの場所を選択します。
    
    ![ワークベンチツールメニュー](/mulesoft/current/ja-jp/rpa-builder/6.3/_images/workbench-tools-menu.png)

## [](#分析パッケージディレクトリ)分析パッケージディレクトリ

**\[Run Workflow (ワークフローを実行)\]**​ ボタンを使用するか ​_F7_​ キーを押してローカルでワークフローを初めて開始すると、RPA Builder で ​`custom`​ ディレクトリが作成されます。​`custom`​ ディレクトリへのパスは、​`C:\Users\[UserName]\Documents\MuleSoft\Cache\[Process-GUID]\[Activity- GUID]\Robot\custom\`​ です。

\[Workflow (ワークフロー)\] タブを右クリックし、​**\[Open Workflow Location (ワークフローの場所を開く)\]**​ を選択して、​`C:\Users\[UserName]\Documents\MuleSoft\Cache\[Process-GUID]\[Activity- GUID]\`​ フォルダーを開きます。

スクリーンショットやログファイルなどの追加データをプロジェクトの ​`custom`​ フォルダーに保存することで、それらを分析パッケージに追加できます。エラーが発生すると、RPA Manager によってこのフォルダーのすべてのファイルが分析パッケージにまとめられます。

RPA Bot でワークフローが実行されると、分析パッケージは、ボットが実行されているマシンに保存されます。

## [](#関連情報)関連情報

- [ワークフローの実行およびワークフロー実行結果の使用](https://docs.mulesoft.com/jp/rpa-builder/6.3/running-workflows-and-using-workflow-run-results)
- [ワークフローデバッガーの使用](https://docs.mulesoft.com/jp/rpa-builder/6.3/using-workflow-debugger)