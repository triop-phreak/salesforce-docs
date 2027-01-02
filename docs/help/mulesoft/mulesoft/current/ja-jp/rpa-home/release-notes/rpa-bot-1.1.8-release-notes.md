---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 43b1d95bed15c5eea1da079398c1ab4b6b3428289f487e939d83641c5df39e81
title: RPA Bot 1.1.8 リリースノート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/release-notes/rpa-bot-1.1.8-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/release-notes/rpa-bot-1.1.8-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 501d6ebceb5a03d468a718363f728646ac639408a671f6f610e8fc4fb54660dd
description: MuleSoft Documentation Site
products:
  - RPA
  - Release Notes
latest: true
---
# RPA Bot 1.1.8 リリースノート

RPA Bot とは、オンプレミス環境で実行され、割り当てられた自動化を実行するソフトウェアロボットです。

新機能、機能強化、バグ修正をすべて利用するには、必ず各 RPA アプリケーションの最新バージョンを使用してください。

## [](#2023-年-3-月-14-日)2023 年 3 月 14 日

## [](#新機能)新機能

- 読みやすくするために、ログファイルエントリがよりコンパクトで簡潔になりました。
- 読みやすくするために、RPA Configurator からの ​**\[TEST SETTINGS (設定をテスト)\]**​ ダイアログの ​**\[パラメーター\]**​ 項目のサイズが大きくなりました。
- 設定エラーを回避するために、RPA Bot でユーザー設定の詳細が ​`username@mydomain.com`​ の形式で ​`mydomain\username`​ に変換されるようになりました。
- RDP 接続に有人デスクトップモードを使用できるようになりました。これにより、VM 環境でデスクトップモードを使用できます。
- RPA Bot でセッションの設定中に設定の問題が表示されるようになりました。これらの問題は、RPA Manager の実行結果セクションに表示されます。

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
<p>RPA Bot で、新しい Chrome ドライバーが使用できる場合にランタイムパッケージの更新が適切にトリガーされるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472105</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Bot Configurator で、無効な URL を使用して接続をテストしたときに誤解を招きやすいエラーメッセージである「A task was canceled (タスクがキャンセルされました)」が表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11346658</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Bot で、インストールフォルダー (​<code>C:\Program Files\MuleSoft\RPABot</code>​) にファイルアクセスエラーの原因となっていた空の ​<code>logfile.txt</code>​ ファイルが作成されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12573272</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com/s/)
- [MuleSoft サービス](https://www.mulesoft.com/support-and-services)