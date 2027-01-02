---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 2462b01f9d0be12cb8eaa84d5b5957d8920cf8a04a29936c9bfc2af45de4bb60
title: RPA Builder 6.4.0 リリースノート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/release-notes/rpa-builder-6.4.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/release-notes/rpa-builder-6.4.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a1cf7ddbaf26491e941f4ef419030c281ecbc3820cd021095d5c16c1fc5fb63b
description: MuleSoft Documentation Site
products:
  - RPA
  - Release Notes
latest: true
---
# RPA Builder 6.4.0 リリースノート

RPA Builder とは、プロセスのアクションステップを指定することで自動化をビルドできるオンプレミスアプリケーションです。

新機能、機能強化、バグ修正をすべて利用するには、必ず各 RPA アプリケーションの最新バージョンを使用してください。

## [](#20230731)2023/07/31

## [](#新機能)新機能

- 新しい JSONPath 式ビルダーでは、JSON ファイルをインポートし、UI で要素を選択することで、JSONPath 式を構築することができます。
    
    JSONPath 式ビルダーは、JSONPath 式をサポートするアクションステップのウィザードや RPA Builder のメニューバーで使用できます。
- 新しい Save Excel File アクションステップを使用して、Excel Session で行った Excel ファイルへの変更を、実行中のどの時点でも保存することができます。
- RPA Builder は、RPA Recorder のレコーディングに基づいて Mouse Action および Search Pattern アクションステップを作成するようになりました。
- Excel Session のパフォーマンスが向上し、以下をサポートするようになりました。
    
    - 追加のファイル形式 (​`XLSM`​、​`XLSB`​、​`XLS`​)。
    - 20,000 行を超えるファイルの処理。
    - 78 列を超えるファイルの処理。
    - パスワードで保護された Excel ファイルのオープンと作成。
    - **\[Read and write to the same file (同じファイルに対して読み書きを行う)\]**​ 動作モードでの新規ファイルの作成。
    - Excel Controlled Loop はシステムのロケール設定を使用して日付を読み取って表示し、書式が変更されないようにします。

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
<p>正規表現で条件を指定して、読み込む行数を 1 行に制限した場合でも、Excel Controlled Loop が正しく実行されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13629972</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>REST Call ウィザードで、[Base URL (ベース URL)] 項目にピン変数を設定して保存しようとしたときにエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13679169</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Builder インストーラーに使用しない DLL ファイルが含まれなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13759870/W-13079569</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com/s/)
- [MuleSoft サービス](https://www.mulesoft.com/support-and-services)