---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 640c7266c9a04ec56b4df9969ac4d7f72dfaf6c0227e31bbf1ea9f8b84be0c1d
title: アウトバウンド EDIFACT メッセージの送信設定の定義
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/edifact-send-settings.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/edifact-send-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6d0a16c3e342cef5e4f1c6942f3a8f6cc7d60a8dfe561d533598559628e0c812
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# アウトバウンド EDIFACT メッセージの送信設定の定義

Partner Manager では、アウトバウンド EDIFACT トランスミッションをホストからパートナーに送信するときに適用される EDIFACT エンベロープパラメーター、検証ルール、制御番号、文字エンコード、区切り文字を設定できます。

パートナーの EDIFACT 送信設定を定義する手順は、次のとおりです。

1. サイドバーで ​**\[Partners (パートナー)\]**​ を選択します。
2. 送信設定を定義するパートナーを選択します。
3. **\[Validation and acknowledgement settings (検証と肯定応答の設定)\]**​ セクションの ​**\[Send to <partner-name> (<パートナー名> に送信)\]**​ 列で、​**\[EDIFACT\]**​ をクリックします。
4. 定義する設定を選択します。
    
    - [一般設定](#general-settings)
    - [グローバル制御番号](#global-control-numbers)
    - [文字セットと区切り文字](#character-set)
5. **\[Save (保存)\]**​ をクリックします。

パートナーの設定ページの値は、そのパートナーに送信されるすべての EDIFACT メッセージのデフォルトとして使用されます。メッセージフローレベルで定義した設定は、アウトバウンドメッセージフローの作成時にカスタムオプションを選択することで上書きできます。

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">変更がランタイムで有効になるには、最大 5 分かかる場合があります。</td></tr></tbody></table>

## [](#general-settings)一般設定

次の設定を使用して、アウトバウンド EDIFACT メッセージの一般的な検証ルールを設定します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">設定</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト値</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Send Syntax Version (構文バージョンを送信)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">アウトバウンドメッセージの構文バージョン。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">VERSION4</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Send UNA (UNA を送信)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">有効にすると、生成された EDIFACT ペイロードの先頭に UNA セグメントを追加します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">有効化</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce valid characters (有効な文字を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">有効な文字を適用します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">有効化</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce length limits (長さ制限を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">使用されている EDI スキーマで定義されている長さ制限に対してデータ要素を検証します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">有効化</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Expect CONTRL for each transmission sent to &lt;partner&gt; (&lt;パートナー&gt; への各送信で CONTRL を想定)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">有効にすると、UNB-09 を ​<code>1</code>​ に設定します。これは、パートナーの応答で技術的肯定応答が想定されることを示します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Disabled (無効)</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Enforce code set validations (コードセット検証を適用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">オンにすると、Partner Manager は EDIFACT スキーマで定義されている EDIFACT コードセット検証を適用します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">Disabled (無効)</p></td>
</tr>
</tbody>
</table>

## [](#global-control-numbers)グローバル制御番号

Partner Manager は、グローバル制御信号を、アウトバウンドメッセージフローで生成される EDIFACT インターチェンジのパートナーレベルで適用します。これらの制御番号は、機能肯定応答を含めてパートナーに送信されるすべてのメッセージ種別で順序付けられます。制御番号はデフォルト値の ​`1`​ から開始され、組織がアウトバウンドトランスミッションを送信するたびに連続的に増加します。

シーケンスを維持して重複を回避するために初期値を変更する手順は、次のとおりです。

1. **\[Change (変更)\]**​ をクリックして、目的の初期制御番号を入力します。
2. **\[Save (保存)\]**​ をクリックします。

\[NOTE\] ランタイムで変更が有効になるまでに最大 5 分かかります。

## [](#character-set)文字セットと区切り文字

次の設定を使用して、生成される EDIFACT ペイロードの文字エンコードと区切り文字を設定します。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">設定</th>
<th class="tableblock halign-left valign-top">説明</th>
<th class="tableblock halign-left valign-top">デフォルト</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Character encoding (文字エンコード)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>メッセージで使用する文字エンコード。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">ASCII_B</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Data element separator (データ要素区切り文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">データ要素を区切るために使用する文字 (16 進数のコードを使用できます)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">+</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Component separator (コンポーネントの区切り文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">コンポーネントを区切るために使用する文字 (16 進数のコードを使用できます)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">:</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Repetition separator (反復の区切り文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">反復の区切り文字 (16 進数のコードを使用できます)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">*</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Segment terminator (セグメント終端文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">セグメントの終端文字 (16 進数のコードを使用できます)。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">'</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Release character (リリース文字)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">区切り文字として使用する文字のエスケープの役割を果たす文字。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">?</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Segment line ending (セグメント行末)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>出力メッセージテキストを読みやすくするためにセグメント間の行末で使用する文字。可能な値の例:</p>
</div>
<div class="ulist">
<ul>
<li>
<p>NONE (なし)</p>
<div class="paragraph">
<p>この文字で区切られたセグメントが含まれる 1 行として EDIFACT ペイロードを生成します。</p>
</div>
</li>
<li>
<p>CR</p>
<div class="paragraph">
<p>復帰</p>
</div>
</li>
<li>
<p>CRLF</p>
<div class="paragraph">
<p>復帰と改行</p>
</div>
</li>
<li>
<p>LF</p>
<div class="paragraph">
<p>改行</p>
</div>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">CRLF</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Test Indicator (テストインジケーター)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>EDIFACT トランザクションセットがテスト用か本番用かを示します。</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Use segment line ending in last Line (最後の行にセグメント行末を使用)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><code>Yes</code>​ の場合、Partner Manager はペイロードの最後のセグメントにセグメント行末文字を適用します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">いいえ</p></td>
</tr>
</tbody>
</table>

## [](#関連情報)関連情報

- [アウトバウンドメッセージフローの作成](https://docs.mulesoft.com/jp/partner-manager/latest/create-outbound-message-flow)
- [パートナーの作成](https://docs.mulesoft.com/jp/partner-manager/latest/create-partner)
- [パートナー設定の変更](https://docs.mulesoft.com/jp/partner-manager/latest/modify-partner-settings)