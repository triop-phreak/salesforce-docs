---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b34453faf6ca7eacbf3a59b05ef216cdda650a135d1afff287bd0d03babc9c7e
title: メッセージ種別の変更
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/modify-message-type-settings.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/modify-message-type-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0bfff2515a5a182e3dca173a955ee07bca24b1d4a51ac70def71732725dd7aa0
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# メッセージ種別の変更

メッセージ種別の設定を変更できますが、変更できる内容はメッセージ種別の使用方法とプロトコルによって異なります。

1. サイドバーで、​**\[<ホスト名>\]**​ ページを選択します。
2. 変更するメッセージ種別を特定します。
3. **\[Edit message type (メッセージ種別を編集)\]**​ ウィンドウで次の設定を変更します。
    
    <table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">メッセージ種別</th>
<th class="tableblock halign-left valign-top">形式</th>
<th class="tableblock halign-left valign-top">変更できる内容</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">Receive from Partners (パートナーから受信)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDIFACT または X12</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><strong>[Schema (スキーマ)]</strong>​ 項目が ​<strong>[Customize (カスタマイズ)]</strong>​ に設定されている場合は、別のスキーマファイルを選択します。</p>
</li>
<li>
<p>リファレンス識別子、ビジネスキー、カスタム属性をマッピングするための別のリファレンスマップファイルを選択します。</p>
</li>
<li>
<p>新しいカスタムメッセージ属性を追加します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JSON または XML</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>別のスキーマファイルを選択します。</p>
</li>
<li>
<p>リファレンス識別子、ビジネスキー、カスタム属性をマッピングするための別のリファレンスマップファイルを選択します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Send to Partners (パートナーに送信)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">任意</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Schema (スキーマ)]</strong>​ 項目が ​<strong>[Customize (カスタマイズ)]</strong>​ に設定されている場合は、別のスキーマファイルを選択します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top" rowspan="2"><p class="tableblock">Source at Host (ホストの送信元)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">EDIFACT または X12</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p><strong>[Schema (スキーマ)]</strong>​ 項目が ​<strong>[Customize (カスタマイズ)]</strong>​ に設定されている場合は、別のスキーマファイルを選択します。</p>
</li>
<li>
<p>リファレンス識別子、ビジネスキー、カスタム属性をマッピングするための別のリファレンスマップファイルを選択します。</p>
</li>
<li>
<p>新しいカスタムメッセージ属性を追加します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">JSON または XML</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="ulist">
<ul>
<li>
<p>別のスキーマファイルを選択します。</p>
</li>
<li>
<p>リファレンス識別子、ビジネスキー、カスタム属性をマッピングするための別のリファレンスマップファイルを選択します。</p>
</li>
</ul>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Target at Host (ホストの送信先)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">任意</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong>[Schema (スキーマ)]</strong>​ 項目が ​<strong>[Customize (カスタマイズ)]</strong>​ に設定されている場合は、別のスキーマファイルを選択します。</p></td>
</tr>
</tbody>
</table>
4. カスタムメッセージ属性と \[Receive from Partners (パートナーから受信)\] または \[Source at Host (ホストの送信元)\] メッセージ種別との関連付けを解除するには、関連付けられているリファレンスマップから削除します。

## [](#関連情報)関連情報

- [メッセージ種別の作成](https://docs.mulesoft.com/jp/partner-manager/latest/partner-manager-create-message-type)
- [メッセージ種別のリファレンスマップの作成](https://docs.mulesoft.com/jp/partner-manager/latest/create-reference-map)
- [メッセージ種別の削除](https://docs.mulesoft.com/jp/partner-manager/latest/delete-message-types)