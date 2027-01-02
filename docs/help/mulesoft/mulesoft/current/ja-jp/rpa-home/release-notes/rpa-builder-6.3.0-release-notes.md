---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 34e780d35908a4138744d2402e8257e4bc16bf0c0130389c8e6097ac15ffc7de
title: RPA Builder 6.3.0 リリースノート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/release-notes/rpa-builder-6.3.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/release-notes/rpa-builder-6.3.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 98d716166617c7f6da8ed5baefe6620ca689b38b27aacd53e3b92034f9c36dcc
description: MuleSoft Documentation Site
products:
  - RPA
  - Release Notes
latest: true
---
# RPA Builder 6.3.0 リリースノート

RPA Builder とは、プロセスのアクションステップを指定することで自動化をビルドできるオンプレミスアプリケーションです。

新機能、機能強化、バグ修正をすべて利用するには、必ず各 RPA アプリケーションの最新バージョンを使用してください。

## [](#20230703)2023/07/03

## [](#新機能)新機能

- Anypoint Platform のログイン情報を使用してログインできるようになりました。RPA Builder は、組織が Anypoint Platform に移行されているかどうかを自動的に検出し、ログインに必要なログイン情報を求めます。
- Read from Text File、Write to Text File、File Controlled Loop の各アクションステップが、日本語文字 (Shift-JIS および EUC-JP エンコード) をサポートするようになりました。
    
    Read from Text File と File Controlled Loop では、想定されるエンコードを選択するか、または自動エンコード検出を有効にすることができます。Write to Text File では、対象エンコードを選択できます。デフォルトでは、UTF -8 が選択されています。
- Generate and Modify Date and Time アクションステップで、曜日を日本語で出力できるようになりました。
- 新しいアクションステップの Append to Array では、既存の配列に要素を追加できるようになりました。
- File Controlled Loop で、CSV ファイルの区切り文字を定義できるようになりました。
- Iterate over Files が正規表現に対応しました。
- プロキシ設定で、デフォルトでシステムプロキシ設定が使用されるようになりました。
- 新しいワークフロープロパティの MaxRuntime により、ワークフローの最大実行時間を定義できます。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">RPA Recorder</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">6.2.0 以降</p></td>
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
<col style="width: 83.3333%;">
<col style="width: 16.6667%;">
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
<p>Write Bot Message アクションステップの [Additional Customer Info (追加の顧客情報)] の表示ラベルを [Custom Message (カスタムメッセージ)] に変更しました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13485502</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Builder でファイルを読み込んでも「Script run results can not be loaded (スクリプトの実行結果を読み込めません)」というエラーが表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13577924</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスがロックされたときに、リポジトリエクスプローラーのロックアイコンが適切に更新されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13221095</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com/s/)
- [MuleSoft サービス](https://www.mulesoft.com/support-and-services)