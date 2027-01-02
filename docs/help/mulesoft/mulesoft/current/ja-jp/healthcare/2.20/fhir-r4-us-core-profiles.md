---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 19881e3a36749789dceba5a85b607d384eaf13714146c44fab5687b6f96e356a
title: FHIR R4 US コアプロファイル
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/healthcare/2.20/fhir-r4-us-core-profiles.md
canonical_url: https://docs.mulesoft.com/jp/healthcare/2.20/fhir-r4-us-core-profiles
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 7e241dcd7ac1d9111b9ef0397f4a4069520df9a196393c29e1e885df77c4ed76
description: MuleSoft Documentation Site
products:
  - Healthcare
release: "2.20"
latest: false
---
# FHIR R4 US コアプロファイル

MuleSoft Accelerator for Healthcare では、United States Core Data for Interoperability (USCDI) および FHIR R4 リソースのライブラリが提供されます。これは、ヘルスケア開発者が相互運用性のニーズに準拠し、ヘルスケアのデジタルトランスフォーメーションイニシアチブの開発をすばやく開始するのに役立ちます。

Anypoint Platform の標準 (OOTB) ポリシーでは FHIR 準拠の形式でエラーメッセージが提供されないため、 [FHIR エラー API ポリシー](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-error-policy/)​を使用して、エラー応答を取得して FHIR OperationOutcome 準拠の形式で書式設定することもできます。このポリシーを、Anypoint Platform で提供されている他の OOTB API ポリシー (OAuth や JWT など) と一緒に使用することもできます。

すべての FHIR R4 アセットのリストは、​[このリンク](https://docs.mulesoft.com/jp/healthcare/2.20/fhir-r4-resources)​を参照してください。

## [](#uscdi-コアプロファイルアセットリスト)USCDI コアプロファイルアセットリスト

_FHIR R4 USCDI コアプロファイル標準へのコンプライアンスを満たすために作成された API 仕様、データ型、ライブラリ。_

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 30%;">
<col style="width: 30%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">モジュール</th>
<th class="tableblock halign-left valign-top">ライブラリ</th>
<th class="tableblock halign-left valign-top">API 仕様</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">データ型</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-commons-library/">FHIR R4 共通ライブラリ</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-resource-types-library/">リソース種別ライブラリ</a>​<br></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock">なし</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Foundation (基礎)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-documentreference-library/">DocumentReference ライブラリ</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-documentreference-api/">DocumentReference API</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Security (セキュリティ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-provenance-library/">Provenance ライブラリ</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-provenance-api/">Provenance API</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Conformance (適合性)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-capabilitystatement-library/">CapabilityStatement ライブラリ</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-capabilitystatement-api/">CapabilityStatement API</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Administration (管理)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-us-core-patient-library/">Patient ライブラリ</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-practitioner-library/">Practitioner ライブラリ</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-practitionerrole-library/">PractitionerRole ライブラリ</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-device-library/">Device ライブラリ</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-organization-library/">Organization ライブラリ</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-location-library/">Location ライブラリ</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-careteam-library/">CareTeam ライブラリ</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-encounter-library/">Encounter ライブラリ</a>​<br></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-us-core-patient-api/">Patient API*</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-practitioner-api/">Practitioner API</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-practitionerrole-api/">PractitionerRole API</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-device-api/">Device API</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-organization-api/">Organization API</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-location-api/">Location API</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-careteam-api/">CareTeam API</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-encounter-api/">Encounter API</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Clinical (臨床)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-us-core-allergyintolerance-library/">AllergyIntolerance ライブラリ</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-careplan-library/">CarePlan ライブラリ</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-goal-library/">Goal ライブラリ</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-procedure-library/">Procedure ライブラリ</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-us-core-condition-library/">Condition ライブラリ</a>​<br></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-us-core-allergyintolerance-api/">AllergyIntolerance API*</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-careplan-api/">CarePlan API</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-goal-api/">Goal API</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-procedure-api/">Procedure API</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-us-core-condition-api/">Condition API</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Diagnostics (診断)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-us-core-observation-library/">Observation ライブラリ</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-diagnosticreport-library/">DiagnosticReport ライブラリ</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-us-core-observation-api/">Observation API*</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-diagnosticreport-api/">DiagnosticReport API</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-top"><p class="tableblock">Medications (薬剤)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-immunization-library/">Immunization ライブラリ</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medication-library/">Medication ライブラリ</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicationrequest-library/">MedicationRequest ライブラリ</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-immunization-api/">Immunization API</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medication-api/">Medication API</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicationrequest-api/">MedicationRequest API</a></p></td>
</tr>
</tbody>
</table>

_\`\*\`​ でマークされた API では、FHIR R4 と US コア固有の両方のライブラリと API 仕様を使用できます。_

## [](#関連情報)関連情報

- [FHIR R4 リソースリスト](https://docs.mulesoft.com/jp/healthcare/2.20/fhir-r4-resources)
- [MuleSoft Accelerator for Healthcare](https://docs.mulesoft.com/jp/healthcare/2.20/)