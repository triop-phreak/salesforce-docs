---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 85aadec95f3d034d994be1cc8b158639405311a696955f96057070e016fc4c03
title: RPA Builder 6.5.0 リリースノート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/release-notes/rpa-builder-6.5.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/release-notes/rpa-builder-6.5.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: bef94fed12a5ce97318fae31a6e35301d0ecad55e50752b5e5fbe801b65f7c93
description: MuleSoft Documentation Site
products:
  - RPA
  - Release Notes
latest: true
---
# RPA Builder 6.5.0 リリースノート

RPA Builder とは、プロセスのアクションステップを指定することで自動化をビルドできるオンプレミスアプリケーションです。

新機能、機能強化、バグ修正をすべて利用するには、必ず各 RPA アプリケーションの最新バージョンを使用してください。

## [](#20231129)2023/11/29

## [](#新機能)新機能

- いくつかの新しいアクションステップが利用可能です。
    
    - Signature Detection with AWS では、ドキュメントから 1 つ以上の署名を抽出できます。
    - Check Folder では、指定したパスにフォルダーが存在するかどうかをチェックできます。
    - Create Folder では、指定したパスに新しいフォルダーを作成できます。
    - Copy Folder では、すべてのサブフォルダーとファイルと一緒に、フォルダーを指定したパスにコピーできます。
    - Delete Folder では、指定したパスにあるフォルダーとその内容をすべて削除します。
    - Rename Folder では、指定したパスにあるフォルダーの名前を変更できます。
    - Session Based Variables を使用すると、同じセッションで実行されるすべてのワークフローで変数を共有できます。
- Runtime Variables に、プロセス ID、ボット ID、セッション ID、セッション名が含まれるようになりました。
- ロックされたプロセスをダウンロードしようとしたり、ロックされたプロセスに変更をアップロードしようとすると、RPA Builder は通知を表示するようになりました。
- Read Mail と Send Mail は UTF-8、UTF-16、Shift-JIS、EUC-JP のエンコードをサポートするようになりました。
- Select Web Element に、\[Value (値)\]、\[Index (インデックス)\]、\[Text (テキスト)\] の各インバウンド変数が含まれるようになりました。
- Queries with AWS に、\[Confidence first answer (最初の回答の信頼値)\] アウトバウンド変数が含まれるようになりました。
- Copy File と Move file で、宛先フォルダーが存在しない場合には新しいフォルダーを作成できるようになりました。
- String Operations に、\[Reverse string (文字列を反転)\]、\[Uppercase conversion (大文字変換)\]、\[Lowercase conversion (小文字変換)\]、\[Find and return index of string found (文字列を検索してそのインデックスを返す)\] の各操作が追加されました。
- JSONPath 式ビルダーで、結果の式に対して検索条件を設定できるようになりました。
- すべての受信 RPA API 要求に ​`x-correlation-id`​ ヘッダーが含まれるようになりました。
- Mail Session を使用してワークフローをテストするときに、複数のアカウントを切り替えられるようになりました。
- PDF から PNG への変換をサポートする AWS アクションステップで、変換品質を設定できるようになりました。
- 報告されたセキュリティの脆弱性に対処するために、​`CefSharp.Common`​ ライブラリがバージョン 117.2.20 にアップグレードされました。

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
<td class="tableblock halign-left valign-top"><p class="tableblock">6.4.0 以降</p></td>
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
<p>Excel Controlled Loop で、プレビュー中や操作の実行中に数値が無効な形式で表示されたり、切り捨てられたりすることがなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14485859</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Excel Controlled Loop で、プレビュー中および操作の実行中に MM/DD/YYYY 形式の日付が切り捨てられることがなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14485373</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Iterate Over Files で、結果セットが空の場合でもエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14454748</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Excel Controlled Loop で、ヘッダーをアクティブ化して最初のセルにコンテンツを書き込んでもエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14194093</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[Run Results (実行結果)] パネルで、メッセージがワークベンチビューより長い場合でも、エラーメッセージが切り捨てられて表示されることがなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13902897</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com/s/)
- [MuleSoft サービス](https://www.mulesoft.com/support-and-services)