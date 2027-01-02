---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b599949053d5a90ff3e83fb7a59c04655e3b770bd89ed2bb99e2d041de504018
title: "ステップ 6: 自動化のテスト"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/automation-tutorial-test.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/automation-tutorial-test
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 064a0a25bf6aaec7d1f1ac98426bcbfa95219abb8e3eea480dd9a57bba1e990e
description: MuleSoft Documentation Site
products:
  - RPA
latest: true
---
# ステップ 6: 自動化のテスト

ビルドフェーズが完了し、自動化プロジェクトをテストフェーズに進める準備が整いました。テストフェーズでは、自動化プロジェクトに対して必要なテストを実行するためのテストプランを作成します。異なるアクティビティパラメーターを使用してプロセスをテストし、ユーザータスクの完了についてテストするために、複数の設定を作成できます。

このチュートリアルでは、適切なデプロイメントと自動化プロセスの実行を確認するシンプルなテストを作成します。

## [](#ステップ-6-1-テストプランを作成する)ステップ 6.1: テストプランを作成する

テストプランを作成するには、RPA Manager を開いて次の手順を実行します。

1. RPA Manager で ​**\[私の RPA\]**​ > ​**\[私のプロセス\]**​ に移動します。
2. **\[MuleSoft newsletter sign-up (MuleSoft ニュースレター登録)\]**​ プロジェクトをクリックします。
3. **\[パブリッシュ (テスト)\]**​ をクリックします。
4. 確認チェックボックスをクリックし、​**\[テストにリリース\]**​ をクリックします。
5. **\[テストプラン\]**​ 内で、​**\[新規テストプランを作成\]**​ ボタンをクリックします。
6. **\[テストプラン名\]**​ 項目で​**「My Test」**​ (自分のテスト) と記述して ​**\[次へ\]**​ をクリックします。
7. **\[次へ\]**​ をクリックします (このプロセスにアクティビティパラメーターはありません)。
8. **\[次へ\]**​ をクリックします (このプロセスにユーザータスクはありません)。
9. **\[セキュアセッションテストでテストを実行\]**​ を選択し、​**\[タスクバーを有効化 (スタートメニュー、タスクバーボタン)\]**​ をオンにして ​**\[次へ\]**​ をクリックします。
    
    手順に従って ​xref:rpa-bot::configuration.adoc#secure-session​ を設定したことを確認します。手順に従っていない場合、ボットは実行に失敗します。
10. 設定したボットのいずれかを選択して、​**\[完了\]**​ をクリックします。

## [](#step-6-2-テストを実行し結果を調べて本番にパブリッシュする)Step 6.2: テストを実行し、結果を調べて、本番にパブリッシュする

テストプランを実行して結果を確認するには、次の手順を実行します。

1. **\[テストプラン\]**​ パネルで ​**\[テストを開始\]**​ をクリックします。
2. **\[デプロイを行う設定を選択してください\]**​ ウィンドウで、テストプランを選択して ​**\[Execute (実行)\]**​ をクリックします。
    
    ![「デプロイを行う設定を選択してください」 ウィンドウ](/mulesoft/current/ja-jp/rpa-home/_images/test-config-deploy.png)
3. **\[テスト結果\]**​ パネルで ​**\[更新\]**​ をクリックします。
    
    結果がない場合、テストが終了するまでしばらく待ち、もう一度 ​**\[更新\]**​ をクリックします。
4. **\[成功\]**​ 列に「​**1**​」と表示されたボットの新しいエントリがあることを確認します。
    
    ![実行の成功が表示されている \[テスト結果](/mulesoft/current/ja-jp/rpa-home/_images/bot-test-success.png) ウィンドウ\]
5. テストが完了したら、​**\[パブリッシュ (本番)\]**​ をクリックします。
6. 確認チェックボックスをクリックし、​**\[本番にリリース\]**​ をクリックします。

## [](#次のステップ)次のステップ

プロセスが正常に実行されるように自動化を実行するテストプランを作成しました。続いて、プロセスのテストを完了し、本番フェーズにリリースしました。今度は、このプロセスの呼び出し可能な実行設定を作成してプロセスを Anypoint Exchange にパブリッシュします。

[ステップ 7: Exchange への自動化のパブリッシュ](https://docs.mulesoft.com/jp/rpa-home/automation-tutorial-deploy) に進む

## [](#関連情報)関連情報

- [RPA Bot のインストール](https://docs.mulesoft.com/rpa-bot/latest/installation)
- [RPA Bot の設定](https://docs.mulesoft.com/rpa-bot/latest/configuration)