---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a88977d5d0062637c017e90a682680d9b4dcc37f9bf54e698f8d2a0fb7eb31e3
title: RPA Recorder 6.1.0 リリースノート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/release-notes/rpa-recorder-6.1.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/release-notes/rpa-recorder-6.1.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a44216bf3af5c2003598ecfbb365fb34443f4bf2837816b35629ed16b454b55b
description: MuleSoft Documentation Site
products:
  - RPA
  - Release Notes
latest: true
---
# RPA Recorder 6.1.0 リリースノート

RPA Recorder は、自動化のビジネスプロセスをレコーディングするための MuleSoft のツールです。

新機能、機能強化、バグ修正をすべて利用するには、必ず各 RPA アプリケーションの最新バージョンを使用してください。

## [](#2022-年-12-月-06-日)2022 年 12 月 06 日

## [](#新機能)新機能

- 新しい属性選択パネルでは、Web タスクをレコーディングするときに Web 要素の XPath を調整できます。
- Web タスクをレコーディングするときに ​_F2_​ キーを使用して​_マウスオーバー_​イベントを捕捉できるようになりました。
- ホットキーをアクティブ化または非アクティブ化して、RPA Recorder を制御できるようになりました。
- **\[Settings (設定)\]**​ の新しい ​**\[Log Files (ログファイル)\]**​ タブには、ログファイルおよびディレクトリに簡単にアクセスできるボタンがあります。
    
    - 新しい ​**\[Open log file (ログファイルを開く)\]**​ ボタンを使用すると、最新のログファイルを開くことができます。
    - 新しい ​**\[Open log files directory (ログファイルディレクトリを開く)\]**​ ボタンを使用すると、ローカルコンピューターのすべての RPA Recorder ログが含まれているフォルダーを開くことができます。
- RPA Recorder で書き込まれるすべてのファイルのファイル名スキーマが次のように変更されました。
    
    - 値 ​`[process name (プロセス名)]`​ が ​`[process id (プロセス ID)]`​ に変更されました。
    - タイムスタンプがファイル名の末尾ではなく先頭に表示されるようになりました。
- Web タスクレコーディングで、ブラウザーナビゲーションを制御する次の特定のホットキーがサポートされるようになりました。
    
    - _F5_​: ページのソフト更新を実行します。
    - _Ctrl+F5_​: ページのハード更新を実行します。
    - _Alt+右矢印_​: 先に進みます。
    - _Alt+左矢印_​: 前に戻ります。
    - _Ctrl+Enter_​: `www.`​ および ​`.com`​ を URL バーのテキストに追加し、この URL に移動します。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">6.0.0 以降</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Bot</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">1.0.0 以降</p></td>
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
<p>ユーザーパスワードに特定の特殊文字が含まれている場合に RPA Recorder で RPA Manager へのログインに失敗しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12064751</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセス名に特殊文字を使用しても、エラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11954860</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com/s/)
- [MuleSoft サービス](https://www.mulesoft.com/support-and-services)