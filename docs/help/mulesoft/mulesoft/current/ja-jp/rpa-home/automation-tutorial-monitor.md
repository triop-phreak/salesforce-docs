---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dd6d2af385ef87c7b05cbdd4b06a321b25d441b3a5553c3d450fb2e3c15bc038
title: "ステップ 9: 自動化の監視"
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/automation-tutorial-monitor.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/automation-tutorial-monitor
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 37c2249e4d3b5602cf06d17ace0268881b191a04368087f0c27a7ce849da9a46
description: MuleSoft Documentation Site
products:
  - RPA
latest: true
---
# ステップ 9: 自動化の監視

プロセスを Exchange にパブリッシュして Composer から実行したら、Process Monitoring モジュールを使用して、デプロイ済みのボットとプロセス実行の概要を確認します。

## [](#ステップ-9-1-デプロイ済みプロセスのライブストリームを確認する)ステップ 9.1: デプロイ済みプロセスのライブストリームを確認する

デプロイ済みプロセスのライブストリームを確認する手順は、次のとおりです。

1. Composer で、[automation-tutorial-composer.adoc#step-8-1](https://docs.mulesoft.com/jp/rpa-home/automation-tutorial-composer#step-8-1) で作成したフローを開いて編集し、​**\[テスト\]**​ をクリックします。
2. RPA Manager に切り替え、​**Process Monitoring**​ モジュールを開きます。
3. **\[Process Streaming (プロセスストリーミング)\]**​ をクリックします。
4. ページを更新して ​**\[プロセスストリームを表示\]**​ をクリックします。
    
    このボタンが無効で ​**\[実行中のセッションはありません\]**​ と表示されている場合、プロセスがまだ開始されていない、ということです。その場合は、ページを更新してもう一度お試しください。
5. **\[オン\]**​ をクリックしてこのプロセスの画面キャプチャの表示を有効にします。

![プロセス実行を表示するプロセスストリーミングウィンドウ](/mulesoft/current/ja-jp/rpa-home/_images/process-streaming.png)

**\[Process Streaming (プロセスストリーミング)\]**​ セクションには、現在実行中の各実行設定のウィンドウが表示されます。ストリームは、プロセス実行中に RPA Bot が記録する画像のシーケンスで構成されています。

<table><tbody><tr><td class="icon"><i class="fa icon-tip" title="Tip"></i></td><td class="content">このセクションに何も表示されていない場合は、プロセスの実行がすでに完了している可能性があります。つまり、現在実行されていないため、プロセスのストリームが提供されない、ということです。</td></tr></tbody></table>

## [](#ステップ-9-2-デプロイ済みプロセスを監視する)ステップ 9.2: デプロイ済みプロセスを監視する

アクティブなボットとデプロイ済みプロセスを確認する手順は、次のとおりです。

1. RPA Manager で ​**\[Process Monitoring (プロセス監視)\]**​ モジュールを開きます。
2. **\[Bot State and Operation (ボットの状態と操作)\]**​ をクリックします。

**\[Bot State and Operation (ボットの状態と操作)\]**​ セクションには、設定済みボットと現在のプロセス実行のリストが表示されます。

![プロセス実行の結果が表示されている 「Bot state and operation (ボットの状態と操作)」 ウィンドウ](/mulesoft/current/ja-jp/rpa-home/_images/process-monitor.png)

**\[Work done (完了した作業)\]**​ 列には ​**\[1\]**​ と表示されています。これは、プロセスの実行が一度完了したことを裏付けています。

## [](#次のステップ)次のステップ

これで、以前に MuleSoft RPA を使用して作成して Exchange にパブリッシュした自動プロセスを呼び出す Composer フローの作成は完了しました。

このプロジェクトをテンプレートや開始点として使用し、MuleSoft Composer と RPA の間でさらなる自動化プロジェクトやインテグレーションを開発できます。

## [](#関連情報)関連情報

- [プロセス監視](https://docs.mulesoft.com/jp/rpa-manager/processmonitoring-overview)