---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0af53b01fb81e3b722bee3e147f7d108d94a8f7e19390f4d5054d908b9b62a5a
title: プロセスストリーミング
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/processmonitoring-stream.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/processmonitoring-stream
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 85329adbfa9f4204ad5417e6ccbd96175989d5d99e0f223c7ccf0fb5ef92b862
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# プロセスストリーミング

**\[プロセスストリーミング\]**​ ビューには、各本番プロセスの設定、RPA Bot、セッションの数が表示されます。プロセスセッションのライブビューを開いて、ボットの動作を監視できます。

## [](#始める前に)始める前に

- 組織のアクセス管理の管理者に必要な権限を割り当ててもらうよう依頼してください。
    
    <table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>アクション</strong></th>
<th class="tableblock halign-left valign-top"><strong>RPA 権限</strong></th>
<th class="tableblock halign-left valign-top"><strong>非推奨の RPA 権限</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[プロセスストリーミング]</strong>​ ビューを開く</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Operations Viewer (RPA 動作閲覧者)、RPA Operations Manager (RPA 操作マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Process Streaming Open (プロセスストリーミングのオープン)</p></td>
</tr>
</tbody>
</table>
- 最低 1 つの設定が作成されていて、ユーザー自身がプロセスチームのメンバーである本番プロセスのみが表示されます。
- プロセスが実行されるコンピューターのデスクトップを表示するには、実行設定で ​[**\[タスクバーを有効化 (スタートメニュー、タスクバーボタン)**](https://docs.mulesoft.com/jp/rpa-manager/processautomation-deploy#runconfig-execution-enabletaskbar)\]​ をオンにします。オンにしない場合は、黒い画面が表示されます。
- プロセスを実行するコンピューターの RPA Bot コンフィグレーターで、​[**\[Send images for process streaming (プロセスストリーミング用の画像を送信)**](https://docs.mulesoft.com/rpa-bot/latest/configuration#session-settings)\]​ を有効にする必要があります。

## [](#動作中のボットを監視する)動作中のボットを監視する

プロセスストリームを監視して、今何が起きているのかを確認します。

1. **Process Monitoring**​ モジュールの ​**\[プロセスストリーミング\]**​ ビューで、監視する​**プロセス**​の行にある ​**\[プロセスストリームを表示\]**​ をクリックします。
2. **\[オフ/オン\]**​ を切り替えて、ストリームをアクティブ化/非アクティブ化します。
3. ストリームを全画面モードで表示するには、ストリームパネルの ​**\[全画面\]**​ アイコンをクリックします。
4. `ESC`​ キーを押すと、全画面モードが終了して概要ページに戻ります。

## [](#関連情報)関連情報

- [自動化のデプロイ](https://docs.mulesoft.com/jp/rpa-manager/processautomation-deploy)
- [RPA Bot コンフィグレーター - セッションの設定](https://docs.mulesoft.com/rpa-bot/latest/configuration#session-settings)