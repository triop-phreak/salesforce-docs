---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: cb1e4281d73e4e9e9e6685262dea3a79f5530e8a3b3e4723cda318e7214bb0e9
title: X12 - ISA 識別子の値
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/partner-manager/latest/x12-identity-settings.md
canonical_url: https://docs.mulesoft.com/jp/partner-manager/latest/x12-identity-settings
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1b8a2908e8776af9b96d7066f40f2ed1fda0cbcfb53802862c6f99af89c3fa4d
description: MuleSoft Documentation Site
products:
  - Partner Manager
release: 2.x
latest: true
---
# X12 - ISA 識別子の値

この情報は特に X12 で ISA を使用する場合に参照してください。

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
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Qualifier (修飾子)</p></td>
<td class="tableblock halign-left valign-top"><div class="content"><div class="paragraph">
<p>Anypoint Partner Manager では次の識別子種別を使用できます。</p>
</div>
<div class="ulist">
<ul>
<li>
<p><code>01 (DUNS Number)</code>​</p>
</li>
<li>
<p><code>02 (SCAC - Standard Carrier Alpha Code)</code>​</p>
</li>
<li>
<p><code>03 (FMC - Federal Maritime Commission)</code>​</p>
</li>
<li>
<p><code>04 (IATA - International Air Transport Association)</code>​</p>
</li>
<li>
<p><code>07 (Global Location Number (GLN))</code>​</p>
</li>
<li>
<p><code>08 (UCC EDI Number)</code>​</p>
</li>
<li>
<p><code>09 (X.121)</code>​</p>
</li>
<li>
<p><code>10 (DoD - Department of Defense Activity Address Code)</code>​</p>
</li>
<li>
<p><code>11 (DEA - Drug Enforcement Administration)</code>​</p>
</li>
<li>
<p><code>12 (Phone Number)</code>​</p>
</li>
<li>
<p><code>13 (UCS Code)</code>​</p>
</li>
<li>
<p><code>14 (DUNS Number and Suffix Number)</code>​</p>
</li>
<li>
<p><code>15 (Petroleum Accountants Society of Canada Company Code)</code>​</p>
</li>
<li>
<p><code>16 (DUNS Number with a Four Character Suffix)</code>​</p>
</li>
<li>
<p><code>17 (American Bankers Association (ABA) Transit Routing Number (Including Check Digit, 9 Digit))</code>​</p>
</li>
<li>
<p><code>18 (Association of American Railroads (AAR) Standard Distribution Code)</code>​</p>
</li>
<li>
<p><code>19 (EDI Council of Australia Communications ID)</code>​</p>
</li>
<li>
<p><code>20 (HIN - Health Industry Number)</code>​</p>
</li>
<li>
<p><code>21 (Integrated Postsecondary Education Data System, or (IPEDS))</code>​</p>
</li>
<li>
<p><code>22 (Federal Interagency Commission on Education, or FICE)</code>​</p>
</li>
<li>
<p><code>23 (National Center for Education Statistics Common Core of Data 12-Digit Number for Pre-K-Grade 12 Institutes, or NCES)</code>​</p>
</li>
<li>
<p><code>24 (The College Board’s Admission Testing Program 4-Digit Code of Postsecondary Institutes, or ATP)</code>​</p>
</li>
<li>
<p><code>25 (ACT, Inc. 4-Digit Code of Postsecondary Institutions.)</code>​</p>
</li>
<li>
<p><code>26 (Statistics of Canada List of Postsecondary Institutions)</code>​</p>
</li>
<li>
<p><code>27 (Carrier Identification Number)</code>​</p>
</li>
<li>
<p><code>28 (Fiscal Intermediary Identification Number)</code>​</p>
</li>
<li>
<p><code>29 (Medicare Provider and Supplier Identification Number)</code>​</p>
</li>
<li>
<p><code>30 (U.S. Federal Tax Identification Number)</code>​</p>
</li>
<li>
<p><code>31 (Jurisdiction Identification Number Plus 4)</code>​</p>
</li>
<li>
<p><code>32 (U.S. Federal Employer Identification Number (FEIN))</code>​</p>
</li>
<li>
<p><code>33 (National Association of Insurance Commissioners Company Code (NAIC))</code>​</p>
</li>
<li>
<p><code>34 (Medicaid Provider and Supplier Identification Number)</code>​</p>
</li>
<li>
<p><code>35 (Statistics Canada Canadian College Student Information System Institution Codes)</code>​</p>
</li>
<li>
<p><code>36 (Statistics Canada University Student Information System Institution Codes)</code>​</p>
</li>
<li>
<p><code>37 (Society of Property Information Compilers and Analysts)</code>​</p>
</li>
<li>
<p><code>38 (The College Board and ACT, Inc. 6-Digit Code List of Secondary Institutions)</code>​</p>
</li>
<li>
<p><code>AM (Association Mexicana del Codigo de Producto (AMECOP) Communication ID)</code>​</p>
</li>
<li>
<p><code>NR (NRMA - National Retail Merchants Association)</code>​</p>
</li>
<li>
<p><code>SA (User Identification Number)</code>​</p>
</li>
<li>
<p><code>SN (Standard Address Number)</code>​</p>
</li>
<li>
<p><code>ZZ (Mutually Defined)</code>​</p>
</li>
</ul>
</div></div></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identifier value (識別子の値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーの EDI X12-ISA ID。最大長は 15 文字です。適切な EDI X12 インターチェンジ送信者 ID および受信者 ID はパートナーから提供されます。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい<br></p></td>
</tr>
</tbody>
</table>

## [](#x12-gs-の値)X12 - GS の値

この情報は特に X12 で GS を使用する場合に参照してください。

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
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identifier Value (識別子の値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーの EDI X12-GS ID。最大長は 15 文字です。パートナーが適切な EDI X12 グループ送信者/受信者 ID を提供します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい<br></p></td>
</tr>
</tbody>
</table>

## [](#duns)DUNS

この情報は特に識別子として DUNS 番号を使用する場合に参照してください。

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
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identifier Value (識別子の値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーの DUNS 番号。DUNS 番号とは、パートナーが提供し、送信者/受信者 ID に対応する 9 桁の番号です。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい<br></p></td>
</tr>
</tbody>
</table>

## [](#as2-id)AS2 ID

この情報は特に AS2 ID を使用してパートナーを識別する場合に参照してください。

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
<th class="tableblock halign-left valign-top">必須</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Identifier Value (識別子の値)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">パートナーの AS2 ID。パートナーが適切な送信者/受信者 AS2 ID を提供します。</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">はい<br></p></td>
</tr>
</tbody>
</table>

## [](#識別子の削除)識別子の削除

識別子が不要になった場合、削除する必要があることもあります。 既存のホストまたはパートナーの識別子を削除すると、関連付けられたパートナーへの B2B メッセージの識別およびルーティングに影響があります。メッセージフローごとに必ず 1 つ以上の識別子が必要であることを覚えておく必要があります。

識別子を削除するときは、次のことを自問してください。なぜ削除する必要があるのか? 別の識別子に置き換える必要はあるか?

識別子を正常に削除したら、削除した識別子と同じ値で新しい識別子を作成できます。削除する識別子を置き換える必要がある場合は、必要な値と修飾子種別を記録します。

1. サイドバーで ​**\[Partners (パートナー)\]**​ を選択します。
2. **\[Identifiers (識別子)\]**​ セクションで、削除する識別子にカーソルを置き、行の右側に表示されるゴミ箱アイコンをクリックします。
3. 識別子の置き換えが必要な場合は、​**\[New (新規)\]**​ をクリックして、置き換える識別子をこの時点で追加できます。

## [](#関連情報)関連情報

- [X12 設定 - パートナーからの受信](https://docs.mulesoft.com/jp/partner-manager/latest/x12-receive-read-settings)