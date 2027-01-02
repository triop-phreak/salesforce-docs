---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 0e4bde82941fa19b457c4510ca6e5c1138c603d1b49f9e597afa6aba8f3199a6
title: FHIR R4 リソース
collection: mulesoft
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/mulesoft/current/ja-jp/healthcare/2.19/fhir-r4-resources.md
canonical_url: https://docs.mulesoft.com/jp/healthcare/2.19/fhir-r4-resources
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 1f5ec3a474cbbe6e55fada0bed4052eb4b7bf985132c55122446f8202305ca6c
description: MuleSoft Documentation Site
products:
  - Healthcare
release: "2.19"
latest: false
---
# FHIR R4 リソース

MuleSoft Accelerator for Healthcare では、United States Core Data for Interoperability (USCDI) および FHIR R4 リソースのライブラリが提供されます。これは、ヘルスケア開発者が相互運用性のニーズに準拠し、ヘルスケアのデジタルトランスフォーメーションイニシアチブの開発をすばやく開始するのに役立ちます。

Anypoint Platform の標準 (OOTB) ポリシーでは FHIR 準拠の形式でエラーメッセージが提供されないため、 [FHIR エラー API ポリシー](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-error-policy/)​を使用して、エラー応答を取得して FHIR OperationOutcome 準拠の形式で書式設定することもできます。このポリシーを、Anypoint Platform で提供されている他の OOTB API ポリシー (OAuth や JWT など) と一緒に使用することもできます。

US コアプロファイルアセットのリストは、​[このリンク](https://docs.mulesoft.com/jp/healthcare/2.19/fhir-r4-us-core-profiles)​を参照してください。

## [](#fhir-r4-リソースリスト)FHIR R4 リソースリスト

_FHIR R4 標準へのコンプライアンスを満たすために作成された API 仕様、データ型、ライブラリ。_

<table class="tableblock frame-all grid-all stretch">
<colgroup>
<col style="width: 40%;">
<col style="width: 30%;">
<col style="width: 30%;">
</colgroup>
<thead>
<tr>
<th class="tableblock halign-left valign-top">カテゴリ</th>
<th class="tableblock halign-left valign-top">ライブラリ</th>
<th class="tableblock halign-left valign-top">API 仕様</th>
</tr>
</thead>
<tbody>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Foundation (基礎) - Conformance (適合性)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-capabilitystatement-library/">CapabilityStatement</a>​ <sup>[N]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-structuredefinition-library/">StructureDefinition</a>​ <sup>[N]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-implementationguide-library/">ImplementationGuide</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-searchparameter-library/">SearchParameter</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-operationdefinition-library/">OperationDefinition</a>​ <sup>[N]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-compartmentdefinition-library/">CompartmentDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-messagedefinition-library/">MessageDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-structuremap-library/">StructureMap</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-graphdefinition-library/">GraphDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-examplescenario-library/">ExampleScenario</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-capabilitystatement-api/">CapabilityStatement</a>​ <sup>[N]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-structuredefinition-api/">StructureDefinition</a>​ <sup>[N]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-implementationguide-api/">ImplementationGuide</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-searchparameter-api/">SearchParameter</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-operationdefinition-api/">OperationDefinition</a>​ <sup>[N]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-compartmentdefinition-api/">CompartmentDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-messagedefinition-api/">MessageDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-structuremap-api/">StructureMap</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-graphdefinition-api/">GraphDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-examplescenario-api/">ExampleScenario</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Foundation (基礎) - Terminology (用語)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-codesystem-library/">CodeSystem</a>​ <sup>[N]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-valueset-library/">ValueSet</a>​ <sup>[N]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-conceptmap-library/">ConceptMap</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-namingsystem-library/">NamingSystem</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-terminologycapabilities-library/">TerminologiesCapabilities</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-codesystem-api/">CodeSystem</a>​ <sup>[N]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-valueset-api/">ValueSet</a>​ <sup>[N]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-conceptmap-api/">ConceptMap</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-namingsystem-api/">NamingSystem</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-terminologycapabilities-api/">TerminologiesCapabilities</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Foundation (基礎) - Security (セキュリティ)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-provenance-library/">Provenance</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-auditevent-library/">AuditEvent</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-consent-library/">Consent</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-provenance-api/">Provenance</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-auditevent-api/">AuditEvent</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-consent-api/">Consent</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Foundation (基礎) - Documents (ドキュメント)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-composition-library/">Composition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-documentmanifest-library/">DocumentManifest</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-documentreference-library/">DocumentReference</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-catalogentry-library/">CatalogEntry</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-composition-api/">Composition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-documentmanifest-api/">DocumentManifest</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-documentreference-api/">DocumentReference</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-catalogentry-api/">CatalogEntry</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Foundation (基礎) - Other (その他)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-basic-library/">Basic (基本)</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-binary-library/">Binary</a>​ <sup>[N]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-linkage-library/">Linkage</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-messageheader-library/">MessageHeader</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-parameters-library/">Parameters</a>​ <sup>[N]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-subscription-library/">Subscription (サブスクリプション)</a>​<br>
</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-basic-api/">Basic (基本)</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-binary-api/">Binary</a>​ <sup>[N]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-linkage-api/">Linkage</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-messageheader-api/">MessageHeader</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-parameters-api/">Parameters</a>​ <sup>[N]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-subscription-api/">Subscription (サブスクリプション)</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Base (基本) - Individuals (個人)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-patient-library/">Patient</a>​ <sup>[N]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-practitioner-library/">Practitioner</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-practitionerrole-library/">PractitionerRole</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-relatedperson-library/">RelatedPerson</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-person-library/">Person</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-group-library/">Group</a>​<br>
</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-patient-api/">Patient</a>​ <sup>[N]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-practitioner-api/">Practitioner</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-practitionerrole-api/">PractitionerRole</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-relatedperson-api/">RelatedPerson</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-person-api/">Person</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-group-api/">Group</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Base (基本) - Entities #1 (エンティティ #1)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-organization-library/">組織</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-organizationaffiliation-library/">OrganizationAffiliation</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-healthcareservice-library/">HealthcareService</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-endpoint-library/">Endpoint (エンドポイント)</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-location-library/">Location (場所)</a>​<br>
</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-organization-api/">組織</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-organizationaffiliation-api/">OrganizationAffiliation</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-healthcareservice-api/">HealthcareService</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-endpoint-api/">Endpoint (エンドポイント)</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-location-api/">Location (場所)</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Base (基本) - Entities #2 (エンティティ #2)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-substance-library/">Substance</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-biologicallyderivedproduct-library/">BiologicallyDerivedProduct #</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-device-library/">Device</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-devicemetric-library/">DeviceMetric</a>​<br>
</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-substance-api/">Substance</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-biologicallyderivedproduct-api/">BiologicallyDerivedProduct #</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-device-api/">Device</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-devicemetric-api/">DeviceMetric</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Base (基本) - Workflow (ワークフロー)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-task-library/">Task</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-appointment-library/">Appointment</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-appointmentresponse-library/">AppointmentResponse</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-schedule-library/">Schedule</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-slot-library/">Slot</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-verificationresult-library/">VerificationResult</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-task-api/">Task</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-appointment-api/">Appointment</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-appointmentresponse-api/">AppointmentResponse</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-schedule-api/">Schedule</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-slot-api/">Slot</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-verificationresult-api/">VerificationResult</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Base (基本) - Management (管理)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-encounter-library/">Encounter</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-episodeofcare-library/">EpisodeOfCare</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-flag-library/">Flag</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-list-library/">List</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-library-library/">Library</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-encounter-api/">Encounter</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-episodeofcare-api/">EpisodeOfCare</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-flag-api/">Flag</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-list-api/">List</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-library-api/">Library</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Clinical (臨床) - Summary (概要)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-allergyintolerance-library/">AllergyIntolerance</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-adverseevent-library/">AdverseEvent</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-condition-library/">Condition(Problem)</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-procedure-library/">Procedure</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-familymemberhistory-library/">FamilyMemberHistory</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-clinicalimpression-library/">ClinicalImpression #</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-clinicalimpression-library/">Note</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-detectedissue-library/">DetectedIssue</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-allergyintolerance-api/">AllergyIntolerance</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-adverseevent-api/">AdverseEvent</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-condition-api/">Condition(Problem)</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-procedure-api/">Procedure</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-familymemberhistory-api/">FamilyMemberHistory</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-clinicalimpression-api/">ClinicalImpression #</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-clinicalimpression-api/">Note</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-detectedissue-api/">DetectedIssue</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Clinical (臨床) - Diagnostics (診断)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-observation-library/">Observation</a>​ <sup>[N]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-media-library/">Media</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-diagnosticreport-library/">DiagnosticReport</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-specimen-library/">Specimen</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-bodystructure-library/">BodyStructure</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-imagingstudy-library/">ImagingStudy</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-questionnaireresponse-library/">QuestionnaireResponse </a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-molecularsequence-library/">MolecularSequence</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-observation-api/">Observation</a>​ <sup>[N]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-media-api/">Media</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-diagnosticreport-api/">DiagnosticReport</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-specimen-api/">Specimen</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-bodystructure-api/">BodyStructure</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-imagingstudy-api/">ImagingStudy</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-questionnaireresponse-api/">QuestionnaireResponse </a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-molecularsequence-api/">MolecularSequence</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Clinical (臨床) - Medications (薬剤)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicationrequest-library/">MedicationRequest</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicationadministration-library/">MedicationAdministration</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicationdispense-library/">MedicationDispense</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicationstatement-library/">MedicationStatement</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medication-library/">Medication</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicationknowledge-library/">MedicationKnowledge</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-immunization-library/">Immunization</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-immunizationevaluation-library/">ImmunizationEvaluation</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-immunizationrecommendation-library/">ImmunizationRecommendation</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicationrequest-api/">MedicationRequest</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicationadministration-api/">MedicationAdministration</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicationdispense-api/">MedicationDispense</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicationstatement-api/">MedicationStatement</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medication-api/">Medication</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicationknowledge-api/">MedicationKnowledge</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-immunization-api/">Immunization</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-immunizationevaluation-api/">ImmunizationEvaluation</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-immunizationrecommendation-api/">ImmunizationRecommendation</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Clinical (臨床) - Care Provision (ケアプロビジョン)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-careplan-library/">CarePlan</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-careteam-library/">CareTeam</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-goal-library/">Goal</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-servicerequest-library/">ServiceRequest</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-nutritionorder-library/">NutritionOrder</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-visionprescription-library/">VisionPrescription</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-riskassessment-library/">RiskAssessment</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-requestgroup-library/">RequestGroup</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-careplan-api/">CarePlan</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-careteam-api/">CareTeam</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-goal-api/">Goal</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-servicerequest-api/">ServiceRequest</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-nutritionorder-api/">NutritionOrder</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-visionprescription-api/">VisionPrescription</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-riskassessment-api/">RiskAssessment</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-requestgroup-api/">RequestGroup</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Clinical (臨床) - Request &amp; Response (要請 &amp; 応答)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-communication-library/">Communication</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-communicationrequest-library/">CommunicationRequest</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-devicerequest-library/">DeviceRequest #</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-deviceusestatement-library/">DeviceUseStatement</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-guidanceresponse-library/">GuidanceResponse</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-supplyrequest-library/">SupplyRequest #</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-supplydelivery-library/">SupplyDelivery</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-communication-api/">Communication</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-communicationrequest-api/">CommunicationRequest</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-devicerequest-api/">DeviceRequest #</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-deviceusestatement-api/">DeviceUseStatement</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-guidanceresponse-api/">GuidanceResponse</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-supplyrequest-api/">SupplyRequest #</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-supplydelivery-api/">SupplyDelivery</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Financial (財務) - Support (サポート)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-coverage-library/">Coverage (カバー率)</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-coverageeligibilityrequest-library/">CoverageEligibilityRequest</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-coverageeligibilityresponse-library/">CoverageEligibilityResponse</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-enrollmentrequest-library/">EnrollmentRequest</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-enrollmentresponse-library/">EnrollmentResponse</a>​ <sup>[u]</sup></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-coverage-api/">Coverage (カバー率)</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-coverageeligibilityrequest-api/">CoverageEligibilityRequest</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-coverageeligibilityresponse-api/">CoverageEligibilityResponse</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-enrollmentrequest-api/">EnrollmentRequest</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-enrollmentresponse-api/">EnrollmentResponse</a>​ <sup>[u]</sup></p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Financial (財務) - Billing (請求)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-claim-library/">Claim</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-claimresponse-library/">ClaimResponse</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-invoice-library/">Invoice</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-claim-api/">Claim</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-claimresponse-api/">ClaimResponse</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-invoice-api/">Invoice</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Financial (財務) - Payment (支払)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-paymentnotice-library/">PaymentNotice</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-paymentreconciliation-library/">PaymentReconcilliation</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-paymentnotice-api/">PaymentNotice</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-paymentreconciliation-api/">PaymentReconcilliation</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Financial (財務) - General (一般)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-account-library/">Account</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-chargeitem-library/">ChargeItem</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-chargeitemdefinition-library/">ChargeItemDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-contract-library/">Contract</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-explanationofbenefit-library/">ExplanationOfBenefit</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-insuranceplan-library/">InsurancePlan</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-account-api/">Account</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-chargeitem-api/">ChargeItem</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-chargeitemdefinition-api/">ChargeItemDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-contract-api/">Contract</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-explanationofbenefit-api/">ExplanationOfBenefit</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-insuranceplan-api/">InsurancePlan</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Specialized (専門) - Public Health &amp; Research (公衆衛生 &amp; 研究)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-researchstudy-library/">ResearchStudy</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-researchsubject-library/">ResearchSubject</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-researchstudy-api/">ResearchStudy</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-researchsubject-api/">ResearchSubject</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Specialized (専門) - Definitional Artifacts (定義アーティファクト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-activitydefinition-library/">ActivityDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-devicedefinition-library/">DeviceDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-eventdefinition-library/">EventDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-observationdefinition-library/">ObservationDefinition</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-plandefinition-library/">PlanDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-questionnaire-library/">Questionnaire</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-specimendefinition-library/">SpecimenDefinition</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-activitydefinition-api/">ActivityDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-devicedefinition-api/">DeviceDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-eventdefinition-api/">EventDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-observationdefinition-api/">ObservationDefinition</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-plandefinition-api/">PlanDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-questionnaire-api/">Questionnaire</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-specimendefinition-api/">SpecimenDefinition</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Specialized (専門) - Evidence Based Medicine (根拠に基づく医療)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-researchdefinition-library/">ResearchDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-researchelementdefinition-library/">ResearchElementDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-evidence-library/">Evidence</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-evidencevariable-library/">EvidenceVariable</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-effectevidencesynthesis-library/">EffectEvidenceSynthesis</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-riskevidencesynthesis-library/">RiskEvidenceSynthesis</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-researchdefinition-api/">ResearchDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-researchelementdefinition-api/">ResearchElementDefinition</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-evidence-api/">Evidence</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-evidencevariable-api/">EvidenceVariable</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-effectevidencesynthesis-api/">EffectEvidenceSynthesis</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-riskevidencesynthesis-api/">RiskEvidenceSynthesis</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Specialized (専門) - Quality Reporting &amp; Testing (品質レポート &amp; テスト)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-measure-library/">Measure</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-measurereport-library/">MeasureReport</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-testscript-library/">TestScript</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-testreport-library/">TestReport</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-measure-api/">Measure</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-measurereport-api/">MeasureReport</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-testscript-api/">TestScript</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-testreport-api/">TestReport</a>​</p></td>
</tr>
<tr>
<td class="tableblock halign-left valign-middle"><p class="tableblock">Specialized (専門) - Medication Definition (薬剤定義)</p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproduct-library/">MedicinalProduct</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproductauthorization-library/">MedicinalProductAuthorization</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproductcontraindication-library/">MedicinalProductContraindication</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproductindication-library/">MedicinalProductIndication</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproductingredient-library/">MedicinalProductIngredient</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproductinteraction-library/">MedicinalProductInteraction</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproductmanufactured-library/">MedicinalProductManufactured</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproductpackaged-library/">MedicinalProductPackaged</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproductpharmaceutical-library/">MedicinalProductPharmaceutical</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproductundesirableeffect-library/">MedicinalProductUndesirableEffect</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-substancenucleicacid-library/">SubstanceNucleicAcid</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-substancepolymer-library/">SubstancePolymer</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-substanceprotein-library/">SubstanceProtein</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-substancereferenceinformation-library/">SubstanceReferenceInformation</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-substancespecification-library/">SubstanceSpecification</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-substancesourcematerial-library/">SubstanceSourceMaterial</a></p></td>
<td class="tableblock halign-left valign-top"><p class="tableblock"><a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproduct-api/">MedicinalProduct</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproductauthorization-api/">MedicinalProductAuthorization</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproductcontraindication-api/">MedicinalProductContraindication</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproductindication-api/">MedicinalProductIndication</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproductingredient-api/">MedicinalProductIngredient</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproductinteraction-api/">MedicinalProductInteraction</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproductmanufactured-api/">MedicinalProductManufactured</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproductpackaged-api/">MedicinalProductPackaged</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproductpharmaceutical-api/">MedicinalProductPharmaceutical</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-medicinalproductundesirableeffect-api/">MedicinalProductUndesirableEffect</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-substancenucleicacid-api/">SubstanceNucleicAcid</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-substancepolymer-api/">SubstancePolymer</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-substanceprotein-api/">SubstanceProtein</a>​<br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-substancereferenceinformation-api/">SubstanceReferenceInformation</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-substancespecification-api/">SubstanceSpecification</a>​ <sup>[u]</sup><br>
<a href="https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-r4-substancesourcematerial-api/">SubstanceSourceMaterial</a></p></td>
</tr>
</tbody>
</table>

NOTE:

_\[N\] は規範的な内容を示します。この内容は安定しているとみなされ、「ロック」されており、FHIR バージョン間互換性ルールに従います。詳細は、HL7 FHIR の_ [「​_Version Management Policy (バージョン管理ポリシー)_​」](https://www.hl7.org/fhir/versions.html#2.7.0)​を参照してください。

_\[u\] は、リソースがまだ開発中であり、適切な作業グループによってレビュー中であることを示します。_

_\# は、リソースに試用メモがあることを示します。_

## [](#fhir-エラー-api-ポリシー)FHIR エラー API ポリシー

この FHIR エラー API ポリシーを使用して、エラー応答を取得して FHIR OperationOutcome 準拠の形式で書式設定します。このポリシーを、Anypoint Platform で提供されている他の標準 API ポリシー (OAuth や JWT など) と一緒に使用することもできます。

FHIR エラー API ポリシーについての詳細は、次のページを参照してください。

- [FHIR エラー API ポリシー](https://anypoint.mulesoft.com/exchange/org.mule.examples/fhir-error-policy/)

## [](#関連情報)関連情報

- [FHIR R4 US コアプロファイルアセット](https://docs.mulesoft.com/jp/healthcare/2.19/fhir-r4-us-core-profiles)
- [MuleSoft Accelerator for Healthcare](https://docs.mulesoft.com/jp/healthcare/2.19/)