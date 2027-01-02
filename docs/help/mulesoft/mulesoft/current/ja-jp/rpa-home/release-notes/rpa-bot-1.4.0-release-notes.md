---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 4582896fa932961ded3ff07a7030ad1cd2887ba25ccbf9ed971f12dc95e50a69
title: RPA Bot 1.4.0 リリースノート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/release-notes/rpa-bot-1.4.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/release-notes/rpa-bot-1.4.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6570e38fb8c80fa86f827df8ace9819a696ed4d3e64b4c9a28b3d157523a1062
description: MuleSoft Documentation Site
products:
  - RPA
  - Release Notes
latest: true
---
# RPA Bot 1.4.0 リリースノート

RPA Bot とは、オンプレミス環境で実行され、割り当てられた自動化を実行するソフトウェアロボットです。

新機能、機能強化、バグ修正をすべて利用するには、必ず各 RPA アプリケーションの最新バージョンを使用してください。

## [](#20231110)2023/11/10

## [](#新機能)新機能

- スクリプトでワークフローを実行する際に Bot GUID を提供するようになったため、RPA Builder のランタイム変数で Bot GUID を提供できるようになりました。
- **\[Check interval (確認間隔)\]**​ オプションが 1 ～ 15 秒の範囲に制限されるようになりました。現在、このオプションを 15 秒より大きい値に設定している場合、この機能拡張がリリースされた時点で 15 秒にリセットされます。
- RPA Bot コンフィグレーターに新しい ​**\[System Settings (システム設定)\]**​ パネルを追加しました。このパネルには、ホストコンピューターの基本設定を定義するためのオプションがあります。
- `key`​、​`type`​、​`name`​ のレジストリ値を追加することにより、ログシステム情報を拡張しました。
- \[Session Settings (セッション設定)\] パネルから ​**\[Test Settings (設定をテスト)\]**​ ボタンを削除しました。
- MuleSoft ​`rpa-freerdp-2.10.dll`​ を使用する、FreeRdp に似たコマンドラインテストツールを作成しました。
- 受信ユーザー/カスタマー/テナント API 要求のイングレスを通過するすべてのトラフィックに ​`x-correlation-id`​ ヘッダーを追加しました。

## [](#互換性)互換性

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">アプリケーション</th>
<th class="tableblock halign-left valign-top">バージョン</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Builder</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6.4.0 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Recorder</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6.4.0 以降</p></td>
</tr>
</tbody>
</table>

## [](#修正された問題)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 66.6666%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">問題の解決</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RunActivity の開始時の試行回数を 20 x 2 秒に増やした結果、​<code>RegisterProcessInstance</code>​ が正しく機能するようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14283854</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Bot はプロセスの実行を停止しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14202513</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Bot で複数回実行される処理で実行時間の違いがなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14159982</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Bot が Windows 2019 および 2022 Terminal Server で RDP セッションを作成するようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14304342</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Bot セットアップのサイレントインストールを使用しても、ゼロだけの無効な Bot GUID が作成されることがなくなりました。これにより、RPA Manager に正常に接続できるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14378025</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com/s/)
- [MuleSoft サービス](https://www.mulesoft.com/support-and-services)