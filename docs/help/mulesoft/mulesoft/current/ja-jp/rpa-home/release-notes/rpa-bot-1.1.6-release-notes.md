---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 31b56dc2a09c6e12284061a833f4efb4c79ec6c358dea8437e9b5d87d1793e65
title: RPA Bot 1.1.6 リリースノート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/release-notes/rpa-bot-1.1.6-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/release-notes/rpa-bot-1.1.6-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 2f29cc23586bae31385a9b1a7d3c479b66ff25c41c09c4f5f34a30ba37765fa5
description: MuleSoft Documentation Site
products:
  - RPA
  - Release Notes
latest: true
---
# RPA Bot 1.1.6 リリースノート

RPA Bot とは、オンプレミス環境で実行され、割り当てられた自動化を実行するソフトウェアロボットです。

新機能、機能強化、バグ修正をすべて利用するには、必ず各 RPA アプリケーションの最新バージョンを使用してください。

## [](#2023-年-1-月-20-日)2023 年 1 月 20 日

## [](#新機能)新機能

- パッケージサイズとネットワークトラフィックを削減できるようにパッケージプロセスが改善されました。
- Bot Configurator のメッセージの内容がわかりやすくなるように言葉遣いが改善されました。
- トレーサビリティを高めるために、RPA Bot ですべての REST 要求にトレースヘッダー (​`x-trace-id`​) が含まれるようになりました。このヘッダーはデバッグモードで記録されたすべての REST コールに表示されます。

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
<p>RPA Bot ですべての呼び出し可能なプロセスが正常に実行されるようになり、RPA Manager でプロセスインスタンスが機能停止しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12250345</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Bot で一般的な脅威、ファイルサイズの制限、有効なコンテンツ構造を確認することにより、ダウンロードされた ​<code>.zip</code>​ パッケージの整合性が検証されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11697767</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ログファイルパッケージの要求でタスクに成功した場合にタスク結果が​<code>失敗</code>​とマークされなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11346639</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ボットで実行に失敗した呼び出し可能なプロセスを RPA Manager が再起動しようとしたときに RPA Bot でエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11680817</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com/s/)
- [MuleSoft サービス](https://www.mulesoft.com/support-and-services)