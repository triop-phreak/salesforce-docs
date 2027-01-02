---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c86fd770fc60b73399f54390e03537fb3ca531912a613b80cb10be40c1fcbb5f
title: A2A 個人情報 (PII) ディテクターポリシー
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/gateway/1.10/policies-included-a2a-pii-detector.md
canonical_url: https://docs.mulesoft.com/jp/gateway/1.10/policies-included-a2a-pii-detector
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a49eee7f8f6231e7b4a38e679204393aa06bb6a5026856c7105516522d5b6084
description: MuleSoft Documentation Site
products:
  - Omni Gateway
release: "1.10"
latest: false
---
# A2A 個人情報 (PII) ディテクターポリシー

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 25%;">
<col style="width: 75%;">
</colgroup>
<tbody>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>ポリシー名</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A PII ディテクターポリシー</p></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>概要</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">エージェントに送信される要求で個人情報 (PII) を検出します</p></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>カテゴリ</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">A2A</p></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>使用可能な最小 Flex Gateway バージョン</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">v1.9.3</p></td>
</tr>
<tr>
<td class="tableblock halign-right valign-top"><p class="tableblock"><strong>返される状況コード</strong></p></td>
<td class="tableblock halign-left valign-top"></td>
</tr>
</tbody>
</table>

<table><tbody><tr><td class="icon"><i class="fa icon-note" title="Note"></i></td><td class="content">このポリシーでは、Agent2Agent プロトコル (A2A) バージョン v0.2.3 以前がサポートされます。A2A バージョンについての詳細は、 <a href="https://github.com/a2aproject/A2A/releases">「A2A Releases (A2A リリース)」</a>​を参照してください。</td></tr></tbody></table>

## [](#概要)概要

A2A PII ディテクターポリシーでは、エージェントに送信される要求で個人情報 (PII) を検出します。PII が検出された場合、要求を記録またはブロックできます。PII が検出された場合、ポリシー違反は必ず報告されます。

## [](#ポリシーのパラメーターの設定)ポリシーのパラメーターの設定

### [](#flex-gateway-のローカルモード)Flex Gateway のローカルモード

A2A PII ディテクターポリシーはローカルモードではサポートされません。

### [](#connected-mode)管理 Flex Gateway および Flex Gateway の接続モード

UI からポリシーを API インスタンスに適用するときに、以下のパラメーターが表示されます。

<table class="tableblock frame-all grid-all fit-content spread">
<colgroup>
<col>
<col>
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">要素</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Entities (エンティティ)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>検出する PII の種別を定義する配列。複数の PII 種別を選択できます。サポートされている値は、​<code>Email (メール)</code>​、​<code>US SSN</code>​、​<code>Credit Card (クレジットカード)</code>​、​<code>Phone Number (電話番号)</code>​ です。
<br>
詳細は、​<a href="#pii-types">PII Types (PII 種別)</a>​を参照してください。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>アクション</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>PII が検出された場合に実行するアクション。サポートされている値は、​<code>Log (記録)</code>​ または ​<code>Block (ブロック)</code>​ です。</p>
</div></div></td>
</tr>
</tbody>
</table>

### [](#pii-types)PII Types (PII 種別)

A2A PII ディテクターポリシーを設定する際に、検出する PII の種別を選択できます。

次の表で、このポリシーで検出できる PII の種別について説明します。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 16.6666%;">
<col style="width: 83.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">PII 種別</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Email (メール)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p><code>User.Name+tag@example.com</code>​ などの標準的なメールアドレス</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>US SSN</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>標準的な形式の米国社会保障番号 (SSN) : <code>XXX-XX-XXXX</code>​。ここで、各 ​<code>X</code>​ は数字です。たとえば、​<code>123-45-6789</code>​ です。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Credit Card (クレジットカード)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>4 つの数字を省略可能なスペースまたはハイフンで 4 つのグループに区切った形式のクレジットカード番号。例: <code>1234-5678-9012-3456</code>​、​<code>1234 5678 9012 3456</code>​、​<code>1234567890123456</code>​。</p>
</div></div></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Phone Number (電話番号)</p>
</div></div></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>さまざまな書式の米国の電話番号。国コード、括弧、スペース、ハイフン、ドットの有無は問いません。例: <code>123-456-7890</code>​、​<code>(123) 456-7890</code>​、​<code>123.456.7890</code>​、​<code>+1 123 456 7890</code>​、​<code>1234567890</code>​。</p>
</div></div></td>
</tr>
</tbody>
</table>