---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 7093b1a483b637d55dc80424bd925aed18315f6c2e1080582e13ba073696fbca
title: Check Web Element
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/rpa-builder/6.5/toolbox-web-automation-check-web-element.md
canonical_url: https://docs.mulesoft.com/jp/rpa-builder/6.5/toolbox-web-automation-check-web-element
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 8e46ec46cc01d168948d2de11847f2f8464698c0153a7507039da617d25c1a96
description: MuleSoft Documentation Site
products:
  - RPA Builder
release: "6.5"
latest: false
---
# Check Web Element

この ​_Web Automation_​ オブジェクトを使用して、Web サイトまたは Web アプリケーション要素が適切に読み込まれたかどうか、この読み込みにどれだけ時間がかかったかを確認します。​_Check Element_​ オブジェクトは任意の Web サイト要素に対して使用できます。

## [](#プロパティ)プロパティ

**Expected Value (期待値)**​ 属性を有効にするために必要な値を定義します。

**Use regular expression (正規表現を使用)**​ この機能は、選択した属性の値を確認するときに正規表現を使用する場合に使用します。正規表現の概要については、​[「正規表現の使用」](https://docs.mulesoft.com/jp/rpa-builder/6.5/advanced-concepts-using-regular-expressions)​セクションを参照してください。

**Invert Check logic (反転チェックロジック)**​ 有効にすると、​_Check Element_​ オブジェクトは定義した Web 要素が表示されるのを待機するのではなく、これ以上見つからなくなるまで待機します。

## [](#インバウンド変数)インバウンド変数

**Attribute to check (チェックする属性)**

**Check Value (チェックする値)**

**InvertLogic**

**Regular expression (正規表現)**

**Element XPath (要素の XPath)**

**WindowTitle**

## [](#アウトバウンド変数)アウトバウンド変数

_Check Element_​ アクションステップでは、アウトバウンド変数は処理されません。

## [](#ウィザード)ウィザード

_\[Browser Wizard (ブラウザーウィザード)\]_​ を使用して確認する要素を選択するときに、要素に使用可能な属性がドロップダウンメニューでリストされます。属性を選択した後で、その属性の期待値を定義する必要があります。現在の値は自動的にデフォルトとして設定されます。

正規表現を使用して期待値を照合することもできます。正規表現についての詳細は、​[「正規表現の使用」](https://docs.mulesoft.com/jp/rpa-builder/6.5/advanced-concepts-using-regular-expressions)​セクションを参照してください。

このチェックの動作は次のようになります。

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 33.3333%;">
<col style="width: 33.3333%;">
<col style="width: 33.3334%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top"></th>
<th class="tableblock halign-left valign-top"><strong>通常のチェックロジック</strong></th>
<th class="tableblock halign-left valign-top"><strong>反転チェックロジック</strong></th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><em>[Attribute to check (チェックする属性)]</em>​ が空</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定されたタイムアウト期間で指定された XPath に要素があるかどうかのみをチェックします。タイムアウト全体で XPath に要素が見つからない場合は失敗します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">指定された XPath に要素が​<strong>ない</strong>​かどうかをチェックするか、消えるまで待機します。タイムアウト期間中に要素が検出された場合は失敗します。</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock"><strong><em>[Attribute to check (チェックする属性)]</em>​ にエントリがある</strong></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">上記のチェックに加えて、要素が見つかった場合、チェックする属性が ​<em>[Expected Value (期待値)]</em>​ と等しいかどうかをチェックします。タイムアウト期間全体で属性が期待値に等しくなかった場合は失敗します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">上記のチェックに加えて、要素が見つかった場合、チェックする属性が ​<em>[Expected Value (期待値)]</em>​ に等しく​<strong>ない</strong>​かどうかをチェックします。タイムアウト全体の任意の時点で属性が期待値に等しかった場合は失敗します。要素がまったく見つからなかった場合、このチェックはすぐに成功となります。!</p></td>
</tr>
</tbody>
</table>