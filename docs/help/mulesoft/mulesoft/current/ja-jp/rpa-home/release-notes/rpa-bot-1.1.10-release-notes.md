---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 37776b97c2e3acd11557435f75ef0a8185f6de66f0c1d2c6e0200bebed3c390e
title: RPA Bot 1.1.10 リリースノート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/release-notes/rpa-bot-1.1.10-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/release-notes/rpa-bot-1.1.10-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 9c0037c021909dfe6c3de59b3b05643679f57e1fc855835a5c8df32687fcb4be
description: MuleSoft Documentation Site
products:
  - RPA
  - Release Notes
latest: true
---
# RPA Bot 1.1.10 リリースノート

RPA Bot とは、オンプレミス環境で実行され、割り当てられた自動化を実行するソフトウェアロボットです。

新機能、機能強化、バグ修正をすべて利用するには、必ず各 RPA アプリケーションの最新バージョンを使用してください。

## [](#2023-年-4-月-11-日)2023 年 4 月 11 日

## [](#新機能)新機能

- 追跡ログで REST コールエラーの ​`x-request-id`​ が含まれるようになりました。
- 設定からストリーミングを無効にしたときに \[プロセスストリーミング\] ビューに説明画像が表示されるようになりました。
- ログに RFC 3339 形式のタイムスタンプが含まれるようになりました。
- RPA Bot で、新しい Web ドライバーのランタイムパッケージのダウンロードに失敗したときにダウンロードが自動的に再試行されるようになりました。
- プロセスで定義された画面解像度がリモートデスクトップセッションで使用される解像度と異なる場合に、RPA Bot で警告が送信されるようになりました。
- RPA Bot でデスクトップセッションが使用可能であるかどうか定期的に確認され、確認に失敗した場合に警告メッセージが記録されるようになりました。
- デフォルトで、RPA Bot によってすべての要求が HTTPS と TLSv2 を使用して行われるようになりました。今後は HTTP 要求を行うことはできません。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">6.1.1 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Recorder</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6.0.0 以降</p></td>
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
<p>RPA Bot でインストール済みのランタイムパッケージが更新されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12687510</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ボットの再起動後に [プロセスストリーミング] を有効化および無効化できるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12701321</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Bot Configurator で RDP 接続テストを実行した場合、RPA Bot で更新が防止されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12687416</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>停止または失敗後に、RPA Bot で実行中のプロセス実行の再開に失敗しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12366285</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Manager で使用可能な実行結果がある場合、RPA Bot でタスクがキューに再登録されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12636649</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com/s/)
- [MuleSoft サービス](https://www.mulesoft.com/support-and-services)