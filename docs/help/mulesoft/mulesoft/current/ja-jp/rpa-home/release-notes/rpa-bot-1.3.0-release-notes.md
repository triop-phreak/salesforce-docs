---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1dc1d36f002e0f6601931dda2424495ab2a75cb6212e521d794bc2472e1eace9
title: RPA Bot 1.3.0 リリースノート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/release-notes/rpa-bot-1.3.0-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/release-notes/rpa-bot-1.3.0-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 77233e4bcde080b3ccdfd193eda19ee05073256bf6265a05c208bfccfb4b6c6e
description: MuleSoft Documentation Site
products:
  - RPA
  - Release Notes
latest: true
---
# RPA Bot 1.3.0 リリースノート

RPA Bot とは、オンプレミス環境で実行され、割り当てられた自動化を実行するソフトウェアロボットです。

新機能、機能強化、バグ修正をすべて利用するには、必ず各 RPA アプリケーションの最新バージョンを使用してください。

## [](#20230811)2023/08/11

## [](#新機能)新機能

- RPA Bot は、TSplus がインストールされているかどうかを検出して、ログファイルエントリで報告するようになりました。
- Windows 10 や Windows 11 のような単一セッションシステムでは、新たなセッションが利用できなくなると、テストに失敗する可能性があることを示すメッセージが表示されます。
- 実行結果メッセージが改善され、ユーザーがすでにサインイン済みであることや、現在のセキュアセッションが切断状態によってブロックされていることを通知するようになりました。
- RPA Bot が起動時に次のシステム情報をログに記録するようになりました。
    
    - OS 情報
    - TSplus バージョン
    - セキュリティプロバイダープロトコル
- FreeRDP library をバージョン 2.10 に更新しました。
- Bot Logfile パッケージに RPA Bot 設定ファイルを追加しました。
- ランタイムパッケージのダウンロードを最適化しました。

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
<p>RPA Bot が ​<strong>UploadTimeout</strong>​ と ​<strong>DownloadTimeout</strong>​ の設定を無視しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13214227</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Bot は、実行する実行設定がない場合に、不要なプロセス実行情報をサーバーに送信しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13484834</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Bot コンフィグレーターの [Secure Session (セキュアセッション)] ページの名前を変更して、再編成しました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13510931</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>セキュアセッション確立時のセッションエラーメッセージには、セッションユーザーが Windows グループ「リモートデスクトップユーザー」のメンバーでないことも表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13708982</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>FreeRDP が StSem ログファイルと RPA Bot コンフィグレーターで間違ったエラーメッセージを生成しないようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13704840</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Bot のインストール時に API キーが非表示になりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13703817</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>テスト接続機能は、RPA Bot コンフィグレーターのプロキシ設定を無視しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13854428</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Bot セットアップから Visual Studio の再配布可能バージョン 10.0 パッケージを削除しました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13079533</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com/s/)
- [MuleSoft サービス](https://www.mulesoft.com/support-and-services)