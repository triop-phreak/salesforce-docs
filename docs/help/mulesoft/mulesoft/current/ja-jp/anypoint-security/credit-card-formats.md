---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 582a681dafc633941e24b64cf17cbc3455e8f67624936c8af5f4f89ed8173cd6
title: クレジットカード形式
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/anypoint-security/credit-card-formats.md
canonical_url: https://docs.mulesoft.com/jp/anypoint-security/credit-card-formats
source_site: docs.mulesoft.com
content_type: documentation
content_hash: d8a1808b4134a0b615d1c15ab5f84c974cabe175e38100ae085b7e92c17c8b44
description: MuleSoft Documentation Site
products:
  - セキュリティ
latest: true
---
# クレジットカード形式

トークナイゼーションは、​[トークナイゼーション形式を作成](https://docs.mulesoft.com/jp/anypoint-security/create-tokenization-format)​したときのクレジットカードデータドメインの設定方法に応じて、元のカードデータをトークナイズされたデータに置き換えます。

## [](#クレジットカード形式のカスタマイズ)クレジットカード形式のカスタマイズ

組み込みのクレジットカード形式を使用することも、カスタマイズすることもできます。

1. **\[Use custom credit card formats (カスタムクレジットカード形式を使用)\]**​ を選択し、​**\[Add Format (形式を追加)\]**​ をクリックします。  
    または、既存のクレジットカード形式の横にある ​**\[Edit (編集)\]**​ をクリックし、形式を変更することもできます。
2. **\[Add Credit Card Format (クレジットカード形式を追加)\]**​ ダイアログで、カスタマイズする項目の情報を入力し、​**\[Done (完了)\]**​ をクリックします。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 50%;">
<col style="width: 50%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">項目</th>
<th class="tableblock halign-left valign-top">説明</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Name (名前)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カードのカスタマイズの名前。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Start Prefix (開始プレフィックス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カードプレフィックスの先頭の数値 (​<code>51</code>​ など)。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">End Prefix (終了プレフィックス)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カード番号プレフィックス範囲の末尾の数値 (​<code>55</code>​ など)。</p>
<p class="tableblock">開始プレフィックスにサンプル値 51、終了プレフィックスに 55 を使用すると、51 ～ 55 のカードが有効になります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Luhn Check Digit (Luhn チェックデジット)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カードが Luhn 標準に準拠していることを確認する場合は、​<strong>[Include (含める)]</strong>​ チェックボックスをオンにします。<br>
すべての形式の ​<strong>[Check Digit (チェックデジット)]</strong>​ が ​<strong>[Luhn]</strong>​ または ​<strong>[None (なし)]</strong>​ に設定されている必要があります。[luhn] 用と [none (なし)] 用に分ける場合、個別の形式が必要になります。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Number of Digits (桁数)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">カード番号に必要な合計桁数を入力します。</p></td>
</tr>
</tbody>
</table>

1. **\[Save (保存)\]**​ をクリックします。

### [](#項目をカスタマイズする)項目をカスタマイズする

1. **\[Credit Card Formats (クレジットカード形式)\]**​ をクリックします。
2. **\[Use custom credit card formats (カスタムクレジットカード形式を使用)\]**​ を選択します。
3. **\[Edit (編集)\]**​ をクリックします。
4. **\[Edit Credit Card Format (クレジットカード形式を編集)\]**​ ダイアログで、変更を行って、​**\[Done (完了)\]**​ をクリックします。
5. **\[Create Format (形式を作成)\]**​ ページで ​**\[Save (保存)\]**​ をクリックします。