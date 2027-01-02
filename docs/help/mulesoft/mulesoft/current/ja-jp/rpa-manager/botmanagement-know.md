---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: ce49ad2a914df6e54d2851a82d94e50d1cecef67cceed38612ae7cc2994be449
title: ボットについて
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-manager/botmanagement-know.md
canonical_url: https://docs.mulesoft.com/jp/rpa-manager/botmanagement-know
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d832a743f3c5660a4bbdf43937c903892ac01e713115421293c584701c6470ff
description: MuleSoft Documentation Site
products:
  - RPA Manager
latest: true
---
# ボットについて

ボットには、名前、説明、バージョン、ホストに加えて、次のプロパティがあります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 66.6667%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"><strong>プロパティ</strong></th>
<th class="tableblock halign-left valign-top"><strong>説明</strong>​</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bot State (ボットの状態)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ボットの状態:</p>
</div>
<div class="ulist">
<ul>
<li>
<p><strong>OK</strong>​:</p>
<div class="paragraph">
<p>ボットは使用できます。</p>
</div>
</li>
<li>
<p><strong>STOPPED</strong>​:</p>
<div class="paragraph">
<p>ボットは停止されています。</p>
</div>
</li>
<li>
<p><strong>OVERDUE</strong>​:</p>
<div class="paragraph">
<p>ボットは RPA Manager に接続されていません。</p>
</div>
</li>
<li>
<p><strong>UNKNOWN</strong>​:</p>
<div class="paragraph">
<p>ボットの状況が不明です。</p>
</div>
</li>
<li>
<p><strong>RESTARTPENDING</strong>​:</p>
<div class="paragraph">
<p>ボットは再起動中です。</p>
</div>
</li>
<li>
<p><strong>OUT OF SERVICE TIME</strong>​:</p>
<div class="paragraph">
<p>ボットに割り当てられているサービス時間外です。</p>
</div>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Processing (処理中)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>一時停止記号:</p>
<div class="paragraph">
<p>現在、ボットはデプロイされているプロセスを 1 つも実行していません。</p>
</div>
</li>
<li>
<p>再生記号:</p>
<div class="paragraph">
<p>現在、ボットはデプロイされているプロセスを実行中です。</p>
</div>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Test (テスト)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>クロス記号:</p>
<div class="paragraph">
<p>ボットをテストフェーズで使用することができません。</p>
</div>
</li>
<li>
<p>チェックマーク記号:</p>
<div class="paragraph">
<p>ボットをテストフェーズで使用することができます。</p>
</div>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Production (本番)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>クロス記号:</p>
<div class="paragraph">
<p>ボットを本番フェーズで使用することができません。</p>
</div>
</li>
<li>
<p>チェックマーク記号:</p>
<div class="paragraph">
<p>ボットを本番フェーズで使用することができます。</p>
</div>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Timezone (タイムゾーン)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ボットがインストールされているコンピューターで使用しているタイムゾーン。ボットは、タイムゾーンが割り当てられていないすべての時刻が自身のタイムゾーンで設定されているものと解釈します。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Licensed sessions (ライセンス済みセッション数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>チェックマークの付いた盾の記号と数字:</p>
<div class="paragraph">
<p>ボットが同時に使用できるセキュアセッションの最大数。この数字は、ボットがインストールされているハードウェアに依存します。</p>
</div>
</li>
<li>
<p>盾の記号:</p>
<div class="paragraph">
<p>ボットはデスクトップセッション用に設定されています。セキュアセッションは使用できません。</p>
</div>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Deployed sessions (デプロイ済みセッション数)</strong></p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスを実行するためにボットにデプロイされたセッション数。デプロイ済みセッション数は、ライセンス済みセッション数より多くなることがあります。これにより、個別のプロセス実行がスキップされることがあります。</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#始める前に)始める前に

- 最低 1 つのボットが別のコンピューターにインストールされている必要があります。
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
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>Bot Management</strong>​ モジュールを開いてボットを表示する</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Bots Manager (RPA ボットマネージャー)、RPA Operations Viewer (RPA 動作閲覧者)、RPA Operations Manager (RPA 操作マネージャー)、RPA Administrator (RPA 管理者)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Robot Management Open (Robot Management のオープン)</p></td>
</tr>
</tbody>
</table>

## [](#ボットの検索)ボットの検索

**Bot Management**​ モジュールで ​**\[ボット\]**​ ビューを開くと、RPA Manager に接続されているすべてのボットが表示されます。新しくインストールされたボットは自動的に接続されます。

## [](#関連情報)関連情報

- [ボットの管理](https://docs.mulesoft.com/jp/rpa-manager/botmanagement-overview)
- [ボットのサポート](https://docs.mulesoft.com/jp/rpa-manager/botmanagement-support)
- [ボットの管理](https://docs.mulesoft.com/jp/rpa-manager/botmanagement-manage)
- [ボットのトラブルシューティング](https://docs.mulesoft.com/jp/rpa-manager/botmanagement-troubleshoot)