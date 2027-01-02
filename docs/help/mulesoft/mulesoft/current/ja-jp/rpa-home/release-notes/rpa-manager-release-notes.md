---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 1d462625e386f0e8d81fd979413a3d4fa55bb7a305c673dbf7c9ebfec7a0333b
title: RPA Manager リリースノート
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-home/release-notes/rpa-manager-release-notes.md
canonical_url: https://docs.mulesoft.com/jp/rpa-home/release-notes/rpa-manager-release-notes
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 12ee9376cb2be4a8dfb6a4e8fdcd84db2fe0277eb49f34bb3eccf9d8cb404e32
description: MuleSoft Documentation Site
products:
  - RPA
  - Release Notes
latest: true
---
# RPA Manager リリースノート

RPA Manager とは、自動化プロジェクトのクラウドベースのコントロールプレーンです。

## [](#november-13-2024)2024/11/13

### [](#修正された問題)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>間隔スケジュールで、ログインユーザーのタイムゾーンが正しく表示されない問題が修正されました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16739470</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実行設定のアクティビティパラメーターの編集がブロックされなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16821955</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>本番フェーズの実行設定リストで ​<em>[Type (種別)]</em>​ 列をクリックした際に、正しく並べ替えられるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16887965</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された「RPA Project Manager (RPA プロジェクトマネージャー)」権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>「RPA Project Manager (RPA プロジェクトマネージャー)」権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#august-21-2024)2024/08/21

### [](#新機能)新機能

- 本番フェーズへの移行を制限するための新しい権限として​**「Process Publish Restriction for Production Phase (本番フェーズへのプロセスのパブリッシュ制限)」**​が追加されました。

### [](#修正された問題-2)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>プロセス管理の ​<strong>[Categories (カテゴリ)]</strong>​ ページで、重複したアラートが表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14436611</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Finance Analysis (財務分析)]</strong>​ ビューで、誤った​<strong>プロセスマネージャー</strong>​の割り当てが表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14851495</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Create Evaluation (評価を作成)]</strong>​ の ​<strong>[Name (名前)]</strong>​ 項目に、入力文字数のカウンターが表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15301328</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Manager で、​<strong>ビルド</strong>​フェーズから​<strong>テスト</strong>​フェーズ、または​<strong>テスト</strong>​フェーズから​<strong>本番</strong>​フェーズに移行する際に、割り当て済みのアプリケーションが削除されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16380363</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>複数の RPA Bot を並行して更新できるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16382151</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>空の名前で​<strong>カテゴリ</strong>​を作成できなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16393605</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Bot が、同じ実行設定に対するタスクを重複して受信しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16436289</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>無効化されている​<strong>アラートルール</strong>​を編集しても、再アクティブ化されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16528085</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-2)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された「RPA Project Manager (RPA プロジェクトマネージャー)」権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>「RPA Project Manager (RPA プロジェクトマネージャー)」権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#august-19-2024)2024/08/19

### [](#新機能-2)新機能

- 追加のプロセス実行種別として、間隔トリガー、Cron トリガー、オンデマンド実行を設定できるようになりました。
    
    これらの設定は、バージョン 1.7.0 以降のボットでサポートされます。

### [](#既知の問題-3)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された「RPA Project Manager (RPA プロジェクトマネージャー)」権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>「RPA Project Manager (RPA プロジェクトマネージャー)」権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#july-19-2024)2024/07/19

### [](#修正された問題-3)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>RPA Manager は、本番フェーズの実行構成でのプロセストリガー実行のスケジュール変更を適切に保存するようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16169918</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-4)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された「RPA Project Manager (RPA プロジェクトマネージャー)」権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>「RPA Project Manager (RPA プロジェクトマネージャー)」権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#july-5-2024)2024/07/05

### [](#修正された問題-4)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>RPA Manager で、呼び出し可能な実行設定に複数のセッションを割り当てた際に、変更が正しく保存されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16169918</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-5)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された「RPA Project Manager (RPA プロジェクトマネージャー)」権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>「RPA Project Manager (RPA プロジェクトマネージャー)」権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#june-28-2024)2024/06/28

### [](#修正された問題-5)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>RPA Manager で、実行タイムテーブルを設定して保存できるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16110013</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-6)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された「RPA Project Manager (RPA プロジェクトマネージャー)」権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>「RPA Project Manager (RPA プロジェクトマネージャー)」権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#june-26-2024)2024/06/26

### [](#修正された問題-6)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>RPA Builder で、Chrome Web Session または Edge Web Session アクションステップをテストする際に WebDriver を更新しても、エラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16080683</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>JSON 形式のアクティビティパラメーターがアクティビティ間で渡される際にパラメーター値が変更されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15881024</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-7)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#june-20-2024)2024/06/20

### [](#修正された問題-7)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>モーダルの表示時にエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-16043771</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-8)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#june-13-2024)2024/06/13

### [](#修正された問題-8)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>[Usage Summary (利用状況概要)] ビューで、データが矛盾する問題が修正されました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15286541</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[Session Queues (セッションキュー)] ビューで、新しいボットが [Desktop Session (デスクトップセッション)] モードで実行されている場合に ​<strong>Max Sessions</strong>​ = 0 と表示される問題が修正されました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15448320</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>作成されたグローバル変数が、[Unassigned Assets (未割り当てのアセット)] リストに表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15450123</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-9)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#april-29-2024)2024/04/29

### [](#新機能-3)新機能

- RPA Manager で、新しい Intelligent Document Processing (IDP) アクションステップがサポートされました。

### [](#既知の問題-10)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#april-24-2024)2024/04/24

### [](#新機能-4)新機能

- 呼び出し可能な実行設定を Salesforce にパブリッシュして、フローで呼び出し可能アクションとして使用できるようになりました。

### [](#既知の問題-11)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#april-22-2024)2024/04/22

### [](#修正された問題-9)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>日本語を含むプロセス名が、プロセスタイル上で分割されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14835485</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>テーブルセルのコンテンツが、セルのスペースに余裕があるにも関わらず切り詰められる問題が修正されました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15242583</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Manager のホームページでダウンロード可能なアプリケーションのテキストが、ボタン外に表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15312305</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラート対象の ​<strong>[To (email) (宛先 (メール))]</strong>​ 項目が必須として強制されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11716347</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アラート対象のメールアドレスが検証されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11720892</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>非アクティブなアラートルールを編集しても、アクティブ化されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15424278</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-12)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#april-09-2024)2024/04/09

### [](#新機能-5)新機能

- 実行設定の ​**\[Execution (実行)\]**​ のタスクバー要素がデフォルトで有効化されるようになりました。
- **\[Contact Support (サポートに連絡)\]**​ リンクが Salesforce のヘルプページにリダイレクトされるようになりました。

### [](#修正された問題-10)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p><em>[Finance Analysis (財務分析)]</em>​ の ​<strong>[Cost entries (コストエントリ)]</strong>​ ダイアログで、​<strong>[Investment (投資)]</strong>​ 文字列が正しく表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13863725</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><em>ダッシュボード</em>​の ​<strong>[Analysis Interval (分析期間)]</strong>​ の開始日と終了日が正しく設定されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14673236</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Analysis Packages (分析パッケージ)]</strong>​ ウィジェットの合計エントリ数が正しく表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14809568</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>削除されたアラートルールを無効化してから別のアラートルールを有効化しても再び表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14845072</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><em>Bot Workflow Library (ボットワークフローライブラリ)</em>​ の ​<strong>[Description (説明)]</strong>​ 項目の編集中にサイズが正しく変更されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14866579</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Execution Timetable (実行タイムテーブル)]</strong>​ でスケジュールにカーソルを合わせるとツールチップが表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14911375</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>移行前の (レガシー) 組織の非アクティブユーザーのパスワードを他のユーザーがリセットできなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15091753</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスモニターアイコンが ​<strong>[Bot State and Operation (ボット状態と操作)]</strong>​ ビューに表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15106942</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Process Board (プロセスボード)]</strong>​ タスクのツールチップが、マウスのフォーカスが外れると消えるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15233192</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デプロイ済みの実行設定が、​<strong>[Deploy Process (プロセスをデプロイ)]</strong>​ アクションのリストで利用可能として表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15243974</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スケジュール済み実行設定を編集する際に、ユーザータスクのメール送信オプションを設定できるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15292890</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実行設定の ​<strong>[Credential (ログイン情報)]</strong>​ への参照を更新する際に、ユーザーがそのログイン情報のオーナーでない場合は、正しいエラーメッセージが表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15303044</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-13)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#march-25-2024)2024/03/25

### [](#新機能-6)新機能

- RPA Manager は、RPA Bot がセキュアセッションを確立できずにプロセス実行が失敗した場合でも、実行設定を一時停止しなくなりました。
- 以下のビューから新しいプロジェクトを作成できるようになりました。
    
    - **\[RPA Home (RPA ホーム)\]**
    - **\[My RPA (私の RPA)\]**​ > ​**\[My Backlog (私のバックログ)\]**
    - **\[My RPA (私の RPA)\]**​ > ​**\[My Processes (私のプロセス)\]**
    - **\[Process Evaluation (プロセス評価)\]**​ > ​**\[Process Evaluation (プロセス評価)\]**
    - **\[Process Automation (プロセス自動化)\]**​ > ​**\[Process Management (プロセス管理)\]**
    - **\[Process Automation (プロセス自動化)\]**​ > ​**\[Process Management (プロセス管理)\]**​ > ​**<カテゴリ>**

### [](#既知の問題-14)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#march-12-2024)2024/03/12

### [](#修正された問題-11)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p><strong>[Process Matrix (プロセスマトリクス)]</strong>​ でプロセスを選択すると、選択したプロセスに絞り込まれるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14657931</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Credential (ログイン情報)]</strong>​ のすべてのチーム割り当てを削除できるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14693509</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>メール通知に、不正な URL が含まれなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14693359</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスをコピーしても、アクティビティパラメーターが重複しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14999548</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザーワークスペースで、変更が正しく保存されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15147413</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Bot Workflow Library Tags (ボットワークフローライブラリタグ)]</strong>​ ビューに、タグのリストが正しく表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15156528</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>公開ダッシュボードを非公開ダッシュボードとして保存する際にエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15212411</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[Team Backlog (チームバックログ)] の 2 ページ目で、プロセスを取得または拒否する際にエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15130497</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-15)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#february-28-2024)2024/02/28

### [](#新機能-7)新機能

- RPA Manager は、バージョン 1.5.0 以降を実行している RPA Bot の自動更新をサポートするようになりました。

### [](#既知の問題-16)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Bot がすでに更新タスクを実行している状態で、ユーザーがボットの更新を試みると、​<strong>[Tasks (タスク)]</strong>​ にエラーが表示されます。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最初のタスクでボットは正常に更新されるため、このエラーメッセージは無視してください。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-15129879</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#february-15-2024)2024/02/15

### [](#修正された問題-12)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p><strong>[Process Evaluation (プロセス評価)]</strong>​ モジュールの ​<strong>[Qualifiers (自動化のしやすさ)]</strong>​ 列と ​<strong>[Benefits (メリット)]</strong>​ 列に正しい値が表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14657848</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Process Streaming (プロセスストリーミング)]</strong>​ モジュールで、​<em>Gateway Timeout (ゲートウェイタイムアウト)</em>​ エラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14826933</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのオーナーが指定されていない場合でも、プロセスを編集できるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14899326</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-17)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#january-31-2024)2024/01/31

### [](#新機能-8)新機能

- RPA Manager は、バージョン 1.5.0 以降を実行している RPA Bot の自動更新をサポートするようになりました。
    
    RPA Bot の新しいバージョンが利用可能になると、RPA Manager の ​**\[Bot Management (ボット管理)\]**​ モジュールの ​**\[Bots (ボット)\]**​ ビューに ​**\[Update (更新)\]**​ ボタンが表示され、インストール済みの RPA ボットを最新バージョンに更新できるようになりました。

### [](#修正された問題-13)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>2 ページ目以降に表示される実行設定を編集および削除できるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14820123</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いずれかのプロセスのプロジェクトマネージャーが削除されていても、​<strong>[Deployment Map (デプロイメントマップ)]</strong>​ の ​<em>[Test (テスト)]</em>​ タブを開けるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14808512</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>いずれかのプロセスのプロセスオーナーが削除されていても、​<strong>[Finance Analysis (財務分析)]</strong>​ でエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14820620</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Bot Workflow Library (ボットワークフローライブラリ)</strong>​ が日本語で利用できるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14836772</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Bot Workflow Library (ボットワークフローライブラリ)</strong>​ の詳細パネルのツールチップと説明が正しく表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14852032</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-18)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#january-15-2024)2024/01/15

### [](#新機能-9)新機能

- アセットをあるユーザーから別のユーザーに再割り当てできるようになりました。

### [](#修正された問題-14)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>プロセスを Anypoint Exchange に再パブリッシュすると、アセットの説明が更新されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11865540</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのテストフェーズでテストプランを削除しても、他のテストプランが取り消されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14665127</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>テストフェーズでプロセスのテストプランからユーザーを削除できるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14666270</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>定期的実行設定または呼び出し可能な実行設定の ​<strong>[Bots (ボット)]</strong>​ タブで、RPA ボット名の前にあるインジケーターにカーソルを合わせるとツールチップが表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14686687</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-19)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#december-12-2023)2023/12/12

### [](#新機能-10)新機能

- RPA Manager に Anypoint 監査ログが実装され、RPA オブジェクトに対して実行されたアクションの照会可能な履歴を確認できるようになりました。
- **Usage Summary (利用状況概要)**​ がプロセスカテゴリごとにグループ化されるようになりました。
- **\[Usage Summary (利用状況概要)\]**​ に \[Cumulated Bot Run Time (累積ボット実行時間)\] および \[Average Bot Run Time (平均ボット実行時間)\] が ​_hh:mm:ss_​ 形式で表示されるようになりました。

### [](#修正された問題-15)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p><strong>[Upcoming Process Changes (予定されているプロセス変更)]</strong>​ ビューで、​<strong>[Last edited (最終編集)]</strong>​ 列を選択してもエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14293208</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Process Run Results (プロセスの実行結果)]</strong>​ で、プロセスが​<em>実行中</em>​である場合、​<strong>[Endtime (終了時間)]</strong> ​および ​<strong>[Duration (所要時間)]</strong>​ が表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14311008</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Bot の状況が ​<em>OUT OF SERVICE TIME</em>​ でも、​<strong>[Bot Management (ボット管理)]</strong>​ でログをダウンロードできるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14378109</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>異なる組織内であれば、グローバル変数とログイン情報で同じ名前を使用できるようになりました。同じ組織内では、名前は引き続き一意です。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14378876</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Manager のホームページで、動画プレーヤーの [Close (閉じる)] ボタンが、ブラウザーのウィンドウサイズを変更しても消えなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14387182</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>負の値を持つ整数型のグローバル変数を作成できるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13460628</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Business Process Performance</strong>​ ダッシュボードウィジェットが、成功したプロセス実行と失敗したプロセス実行を集計するようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14438065</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Upcoming Process Changes (予定されているプロセスの変更)]</strong>​ ビューに、RPA Builder から一度もアップロードされていないコピーされたプロセスが表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14292949</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実行設定のユーザータスクに割り当てられたユーザーを変更できるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14588383</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Bot API キーの名前を変更できるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14614289</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-20)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#november-3-2023)2023/11/03

### [](#修正された問題-16)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>グローバル変数とログイン情報プールのログイン情報に制限がなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14321062</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA ボットでプロセスの実行が停止しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14329929</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-21)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピー中に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、コピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#october-19-2023)2023/10/19

### [](#修正された問題-17)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>コピーされたプロセスのコピーを作成してもエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14194459</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>Process Automation</strong>​ モジュールの ​<strong>[ボットワークフローライブラリ]</strong>​ メニューが UI から消えることがなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14313721</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-22)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピー中に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、コピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#october-12-2023)2023/10/12

### [](#新機能-11)新機能

- **\[累積使用済みクレジット\]**​ の列が \[利用状況概要\] から削除されました。
- 英数字型のグローバル変数の文字数が 200 文字に制限されなくなりました。
- RPA ボットに時間制限付きのデバッグログを設定できるようになりました。

### [](#修正された問題-18)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>評価条件の ​<strong>[説明]</strong>​ 列がランダムに消えることがなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14037661</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA API を通じて実行状況を取得する際に、​<code>executionId</code>​ に特殊文字が含まれていてもエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14059317</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>デプロイメントマップが日本語にも翻訳されました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14168737</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-23)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピー中に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、コピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#october-05-2023)2023/10/05

このリリースでの変更は元に戻されました。

## [](#september-25-2023)2023/09/25

### [](#新機能-12)新機能

- RPA Manager でアクティビティライブラリを開くことができるようになりました。
- プロセスの実行結果に、呼び出し可能なプロセスとスケジュールされたプロセスの実行 ID が表示されるようになりました。
- トラブルシューティングを改善するために、エラーダイアログに要求 ID が含まれるようになりました。

### [](#修正された問題-19)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>テストフェーズのテストプランでグローバル変数をリンクできるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13980494</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザータスクがプロセスの最初のアクティビティである場合でも、要求されたユーザータスクにアクティビティパラメーターが正しく表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13999038</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>テストフェーズのテストプランで、アクティビティパラメーターに誤った値が表示されることがなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14008168</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><em>[私のバックログ]</em>​ メニューのプロセス評価から自動化を開始しても、エラーが表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14013519</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint アクセス管理で削除したユーザーとチームが RPA Manager に表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13989445</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Bot Management の [プロセス実行統計情報] には、ログインしているユーザーのデータのみが表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14026825</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>拒否されたプロセス評価が正しい状態を表示するようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-14048993</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-24)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピー中に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、コピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#august-23-2023)2023/08/23

### [](#修正された問題-20)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>プロセスの実行中にテストフェーズでプロセスの実行設定を編集すると、詳細な警告が表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13644464</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Bot 設定の保存は、すべてのデータの読み込みが完了するまでできなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13896999</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[私のバックログ]</strong>​ の ​<strong>[給付]</strong>​ 列に正しい列ヘッダーが表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13932862</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA ボットの ​<strong>[セッションキュー]</strong>​ にすべての優先キューが表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12488822</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[私のバックログ]</strong>​ から自動化を開始してもエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13933409</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>チームリストビューに 100 チーム以上を表示できるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13916936</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-25)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピー中に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、コピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#august-4-2023)2023/08/04

### [](#修正された問題-21)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p><strong>[Execution (実行)]</strong>​ タブの ​<strong>[Run in Secure Session &gt; as this user (セキュアセッションで実行)] &gt; [as this user (このユーザーとして)]</strong>​ 設定がログイン情報プールのログイン情報にリンクされている場合でも、呼び出し可能なプロセスが実行に失敗することがなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13871254</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスカードの ​<strong>[さらに表示]</strong>​ をクリックしてプロセスの完全な説明を表示しても、長いプロセス名がウィンドウからはみ出さなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13843102</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-26)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピー中に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、コピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#july-26-2023)2023/07/26

### [](#新機能-13)新機能

- RPA Manager は Anypoint Platform と統合されました。
    
    新規の RPA ユーザーが利用できる新機能と利点や、既存の RPA ユーザーが Anypoint Platform に組織への移行を要求する方法についての詳細は、[Anypoint Platform Integration Overview](https://docs.mulesoft.com/rpa-home/anypoint-migration-overview)を参照してください。

### [](#既知の問題-27)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピー中に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、コピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>利用可能なユーザーのドロップダウンリストには、新しい Anypoint Platform ユーザーは表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>新しい Anypoint Platform ユーザーがリストに表示されるようにするには、RPA Manager に少なくとも 1 回はログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833054</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>最近追加された [RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーは、プロジェクトマネージャーを割り当てるためのドロップダウンメニューには表示されません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>[RPA Project Manager (RPA プロジェクトマネージャー)] 権限を持つユーザーがこのリストに表示されるようにするには、RPA Manager からログアウトして再度ログインする必要があります。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13833036</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#july-25-2023)2023/07/25

### [](#新機能-14)新機能

- デプロイメントマップに、本番フェーズまたはテストフェーズにあるプロセスを除外するための 2 つのタブが追加されました。
- デプロイメントマップのツールチップのテキストとカラースキーマが改善され、読みやすくなりました。

### [](#修正された問題-22)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>プロセスにユーザータスクが含まれない場合には、​<strong>[タスクを処理する準備ができたらすべての関連ユーザーにメール通知を送信します]</strong>​ が有効にならなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13664033</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>テストの開始前や実行設定のデプロイ前の検証プロセスで、エラーメッセージや警告メッセージが表示されるようになりました。RPA Manager は、検証中にエラーが発生した場合、テストまたはデプロイメントをブロックするようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13656062</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-28)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピー中に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、コピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#july-18-2023)2023/07/18

### [](#修正された問題-23)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>プロセスがフェーズを変更しても、通知メールに誤ったユーザー名が表示されないようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13111442</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>スケジュールされた実行設定でセッション数を変更すると、RPA Bot に正しく反映されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13673157</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[プロセス実行プラン]</strong>​ ページで、読み込み時にエラーが表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13697922</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>カテゴリを指定せずにプロセス評価を作成しても、エラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13717288</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>テストフェーズまたは本番フェーズの実行設定で、アクティビティパラメーターを指定または変更できるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13721840</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Manager は、URL が有効な場合に​<em>「URI が無効です」</em>​エラーを表示しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13753194</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-29)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピー中に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、コピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#july-5-2023)2023/07/05

### [](#修正された問題-24)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>ログイン情報プールで、ログイン情報を正しく作成および変更できるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13704977</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-30)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピー中に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、コピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#june-22-2023)2023/06/22

### [](#修正された問題-25)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>呼び出し可能な実行設定の ​<strong>[Execution (実行)]</strong>​ セクションでユーザーを選択できるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13490993</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセス評価のカテゴリが、名前を変更した後も正しく表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13517620</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-31)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピー中に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、コピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#june-12-2023)2023/06/12

### [](#新機能-15)新機能

- プロセス実行結果に、​**Write bot message**​ アクションステップが含まれるすべてのアクティビティのメッセージが表示されるようになりました。
- セキュリティを強化するために、ユーザーとボットの API キーが作成後に表示されないようになりました。API キーは作成時のみコピーできます。

### [](#修正された問題-26)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>権限の説明が正しく表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13477475</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザーがユーザーグループのみを介してそのログイン情報に参照されている場合に、ログイン情報プールでログイン情報を削除しようとしたときにエラーを受信しないようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13505515</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-32)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピー中に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、コピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#may-23-2023)2023/05/23

### [](#修正された問題-27)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>タイムゾーン [Sao Tome Standard Time (サントメ標準時)] がサポートされるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12658271</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>タイムゾーン [Samoa (サモア)] が正しく表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12173355</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>上部のナビゲーションバーで Anypoint Platform へのリンクが正しくリダイレクトするようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13220858</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-33)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピー中に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、コピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#may-15-2023)2023/05/15

### [](#新機能-16)新機能

- RPA Manager に上部のナビゲーションバーが表示されるようになりました。
- 実行設定の ​**\[実行\]**​ タブが改善されました。
    
    - **\[Run in existing desktop session as logged in user (ログイン済みユーザーとして既存のデスクトップセッションで実行)\]**​ オプションが ​**\[指定されたユーザーがサインインしている場合、既存のコンソールまたは RDP セッションで実行します\]**​ になりました。
    - **\[指定されたユーザーがサインインしている場合、既存のコンソールまたは RDP セッションで実行します\]**​ を選択する際に、ユーザーを指定するよう要求されるようになりました。
    - これらの設定は、バージョン 1.2.0 以降を実行している RPA Bot で機能します。以前のバージョンの RPA Bot ではこれらの設定が無視されます。
- **\[ユーザー管理\]**​ の ​**\[MuleSoft RPA Builder assignment (MuleSoft RPA Builder 割り当て)\]**​ オプションが新しい権限​**「Builder Usage (Builder の使用)」**​になりました。
- ユーザーの ​**\[プロジェクトマネージャー\]**​ フラグが新しい権限 ​**\[Project Management (プロジェクト管理)\]**​ に置き換えられました。

### [](#修正された問題-28)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>未処理のユーザータスクからユーザーグループを削除してもエラーが発生しないようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13062881</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザーは​<strong>「Builder Usage (Builder の使用)」</strong>​権限が取り消された後に RPA Builder でプロセスをダウンロードできなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13071216</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-34)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピー中に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、必ずコピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#april-20-2023)2023/04/20

### [](#修正された問題-29)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>5 回エラーが続くと RPA Manager で失敗した実行設定が一時停止されるようになったため、セキュアセッションの作成失敗後に RPA Bot がブロックされたままにならなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12718095</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>未処理のユーザータスクに割り当てるユーザーのリストが空で表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13027522</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>本番のプロセスの実行結果と、RPA Bot のプロセス実行統計で異なる結果が表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12974321</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>一時停止された実行設定が、一時停止できる実行設定のリストに表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12774698</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスストリーミングが無応答でなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-13011702</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-35)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピー中に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、必ずコピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#april-5-2023)2023/04/05

### [](#修正された問題-30)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>ボットタスクで、テキストの代わりに内部識別子が表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12767736</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ビュー間をすばやく切り換えた場合に、[プロセスストリーミング] ビューのコンテンツが正しく表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12723795</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>数分間ページに留まった場合に「Gateway Timeout (ゲートウェイがタイムアウトしました)」エラーが表示されるダイアログが表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12535589</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-36)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピー中に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、必ずコピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#march-17-2023)2023/03/17

### [](#修正された問題-31)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>値に ​<code>#}</code>​ が含まれる英数字のグローバル変数を使用しても、テーブルビューで延々と読み込み画面が表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12636515</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実行設定で使用されるグローバル変数の値が正しく表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12664566</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>空の BPMN が含まれるプロセスをテストフェーズにパブリッシュしても内部サーバーエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12607151</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>PUT</code>​ エンドポイントをコールして呼び出し可能なプロセスを開始しても ​<code>404 - Not found</code>​ エラーが返されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12701176</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-37)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピー中に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、必ずコピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#march-13-2023)2023/03/13

### [](#修正された問題-32)修正された問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 85.7142%;">
<col style="width: 14.2858%;">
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
<p>クラッシュやシステム再起動などのエラーが原因でボットが再起動されたときに、RPA Manager で、RPA Bot によって実行されるプロセス実行が自動的に再開されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12361095</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[実行設定を作成]</strong>​ メニューの ​<strong>[アクティビティパラメーター]</strong>​ のテーブルのコンテンツが適切に配置されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12234671</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[評価条件]</strong>​ のテーブルのコンテンツがエラーなく読み込まれるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12544373</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-38)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピー中に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、必ずコピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#february-24-2023)2023/02/24

### [](#新機能-17)新機能

- \[ログイン情報プール\] のログイン情報をユーザーおよびユーザーグループに割り当てることができるようになりました。
    
    RPA Manager では、このリリースより前に作成されたログイン情報を自動的にすべてのユーザーに関連付けます。ログイン情報を編集して関連付けられたユーザーを変更できます。
- ユーザータスクの新しい ​**\[Copy to Clipboard (クリップボードにコピー)\]**​ ボタンを使用して、アクティビティパラメーター値をクリップボードにコピーできます。
- プロセスボードの配色が Salesforce のスタイルと同じになりました。

### [](#修正された問題-33)修正された問題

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
<p>ユーザーがプロジェクトオーナーまたはプロジェクトマネージャーの場合、そのユーザーに割り当てられたプロセスを削除できなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12193883</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザーは同じ名前で複数の評価条件を作成できなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12024864</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>表示を改善するために、長いアクティビティパラメーター名は切り捨てられるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12244827</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>別のユーザーがログアウトした後で、ユーザーが RPA Manager にログインするときに正しくない権限が割り当てられているように表示されなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12421163</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-39)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピー後に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、必ずコピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#february-01-2023)2023/02/01

### [](#修正された問題-34)修正された問題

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
<p>テスト実行設定を削除しても、データベースエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12463062</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>本番実行設定を削除しても、データベースエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12463050</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>RPA Builder からワークフローをアップロードしても、データベースエラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12463075</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-40)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピーを作成した後に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、必ずコピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#january-26-2023)2023/01/26

### [](#新機能-18)新機能

- パスワードリセットメールで、2FA を有効にしたユーザー向けの 2FA トークンの追加に関する情報が表示されるようになりました。
- 組織の最初の管理者ユーザーに送信される内部メールに、ロールと責任に関する詳細情報が記載されるようになりました。

### [](#修正された問題-35)修正された問題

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
<p>プロセスストリーミングにプロセス実行が適切に表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12421442</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#既知の問題-41)既知の問題

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 42.8571%;">
<col style="width: 42.8571%;">
<col style="width: 14.2858%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">既知の問題</th>
<th class="tableblock halign-left valign-top">回避策</th>
<th class="tableblock halign-left valign-top">ID</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのコピーを作成した後に編集すると、RPA Builder でコピーされたプロセスのインポートに失敗します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>元のプロセスを変更する前に、必ずコピーを RPA Builder にインポートしてからコピーを RPA Manager にアップロードしてください。コピーを RPA Manager にアップロードした後で、元のプロセスを変更すれば、コピーしても問題は発生しません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12472442/W-11954705</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#january-18-2023)2023/01/18

### [](#修正された問題-36)修正された問題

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
<p>他のユーザーの 2 要素認証 (2FA) を無効化できるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12367549</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>リストビューが適切に読み込まれるようになり、包含エンティティが表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12288330</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#january-13-2023)2023/01/13

### [](#新機能-19)新機能

- 種別が OAuth ログイン情報の新しいアクティビティパラメーターが追加されました。
- 記録されたユーザーのタイムゾーンと異なる場合に、RPA Manager でタイムゾーンが明示的に宣言されるようになりました。

### [](#修正された問題-37)修正された問題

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
<p>Anypoint Exchange にパブリッシュされた OpenAPI 仕様に誤った​<strong>必須の</strong>​仕様が含まれなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12141693</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>呼び出し可能な実行設定が [Deployment Map (デプロイメントマップ)] から設定できなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12148933</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>プロセスのチームメンバーがプロセスのタイルに表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12186972</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>ユーザーの設定がワークスペースで適切に保存されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12194534</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#december-16-2022)2022/12/16

### [](#修正された問題-38)修正された問題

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
<p>呼び出し可能な実行設定を Anypoint Exchange にパブリッシュするときに、OpenAPI 仕様 (OAS) の ​<em>[AWS Credentials (AWS ログイン情報)]</em>​ 種別の ​<em>userName</em>​ と ​<em>password</em>​ 項目が RPA Manager に含まれなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12141693</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>日時がログインユーザーと同じタイムゾーンでない場合に、RPA Manager UI に注記が表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12028146</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#december-8-2022)2022/12/08

### [](#修正された問題-39)修正された問題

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
<p>RPA プロセスを実行する 2 つの非同期フローを実行しても、RPA Manager が原因で MuleSoft Composer フローの実行が遅延することがなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12173987/W-12175608</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#december-5-2022)2022/12/05

### [](#修正された問題-40)修正された問題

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
<p>RPA プロセスを実行する 2 つの非同期フローを実行しても、RPA Manager が原因で MuleSoft Composer フローの実行が遅延することがなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12150402/W-12133450</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>実行設定に関係なく、実行設定に ​<strong>[Secure Session Assignment Information (セキュアセッションの割り当て情報)]</strong>​ ボタンが正しく表示されるようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12121199</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><strong>[Process Run Statistics (プロセス実行統計情報)]</strong>​ のデフォルトのカスタム期間が​<em>現在時刻</em>​に開始されて ​<em>1 時間早く</em>​終了するようになりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12104577</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#november-22-2022)2022/11/22

### [](#修正された問題-41)修正された問題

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
<p><strong>[Invoke RPA Process (RPA プロセスを呼び出す)]</strong>​ アクションを使用して大量のデータを照会するときに、MuleSoft Composer で RPA Manager に起因する​<em>タイムアウト</em>​エラーが発生しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12083939</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#november-17-2022)2022/11/17

### [](#新機能-20)新機能

- ユーザーが各自のパスワードをリセットできるようになりました。
- 配色、タイポグラフィ、ボタンが MuleSoft のスタイルに合わせて変更されました。
- **\[Home (ホーム)\]**​ メニュー項目に、新しいクライアントリリースに関する情報をユーザーに通知するバッジが表示されるようになりました。

### [](#修正された問題-42)修正された問題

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
<p>ユーザーが ZScaler を使用してログインできるようになりました。ZScaler によって 1 つの HTTP ヘッダーで複数の IP アドレスが送信される場合に、RPA Manager でログイン試行に失敗しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-12040207</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#october-13-2022)2022/10/13

### [](#新機能-21)新機能

- RPA Manager Web ページの読み込み時間が短縮されました。
- **「User Management Administration (User Management の管理)」**​権限がなくても自分で API キーを作成できるようになりました。

### [](#修正された問題-43)修正された問題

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
<p>RPA Manager で、10 個を超えるリビジョンが含まれるワークフローのアップロードに失敗しなくなりました。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11808671</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#september-29-2022)2022/09/29

### [](#新機能-22)新機能

- ランディングページの ​**\[Download Applications (アプリケーションのダウンロード)\]**​ セクションを折りたためるようになり、スクロールしなくても ​**\[Need More Help (さらにヘルプが必要)\]**​ セクションを表示できるようになりました。
- **学習センター**​の動画の再生時間が表示されるようになりました。
- 利用状況概要に月セレクターが含まれるようになりました。そのため、ユーザーは開始日と終了日で時間範囲を指定する必要がなくなりました。
- アプリケーションの画像サイズの上限が 5 MB になりました。
- ユーザーのプロファイル画像サイズの上限が 5 MB になりました。

### [](#既知の問題-42)既知の問題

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
<p>ユーザーは 10 個を超えるワークフローリビジョンをアップロードできません。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>W-11808671</p>
</div></div></td>
</tr>
</tbody>
</table>

## [](#20220801)2022/08/01

### [](#新機能-23)新機能

MuleSoft は、RPA Manager (次の作業を可能にするクラウドベースのコントロールプレーン) のリリースを発表しました。

- ユーザーアクセスや権限を管理します。
- 自動化実装の実行可能性や金銭的なメリットを評価します。
- RPA プロセスを設計してドキュメント化します。
- 自動化をテストしてデプロイします。
- デプロイした自動化を管理して監視します。

## [](#関連情報)関連情報

- [MuleSoft ヘルプセンター](https://help.mulesoft.com/s/)
- [MuleSoft サービス](https://www.mulesoft.com/support-and-services)