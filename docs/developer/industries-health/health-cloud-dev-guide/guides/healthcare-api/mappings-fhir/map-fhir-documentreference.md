---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b8a9c7f270007815cd15dc9c38040755974326779168664fc949c12096c18565
title: Document​Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-documentreference.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-fhir-documentreference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e81415e03562ed19212a758800cb9fa5e7b7b32d383d9a987604920bf6a2dad
products:
  - Life Sciences
---

# Document​Reference

The `Document​Reference` F​HI​R resource maps to the `Diagnostic​Summary` and `Diagnostic​SummaryDetail` objects in Salesforce​.

## F​HI​R V4​.0 - ​Clinical ​Data ​Model ​Mapping

​Here’s how the fields defined by F​HI​R for [Document​Reference](https://www.hl7.org/fhir/documentreference.html) map to the fields in Salesforce​.

|Document​Reference ​Resource|Salesforce Field|​Type|Salesforce ​Cardinality|Notes|
|----------------------------|----------------|-----|:---------------------:|-----|
|`Master​Identifier`|N/​A|N/​A|N/​A|Not supported|
|`identifier`|`​​​Identifier`|Object|0​.​M|The identifier information for a documentReference is represented as `Identifier` records that reference the DiagnosticSummary record using their `​​​Identifier​.​Parent​RecordId` field​.|
|`status`|`​​Diagnostic​Summary​.Status`|Picklist|1.1|While FHIR defines `document​Reference.status` as a code, the Salesforce implementation is a picklist.|
|`docStatus`|`​​Diagnostic​Summary​.Document​Stage`|Picklist|0.1|While FHIR defines `document​Reference.docStatus` as a code, the Salesforce implementation is a picklist.|
|`type`|`​​Diagnostic​Summary​.Document​Type​CodeId`|Lookup: CodeSet​Bundle|0.1|N/A|
|`category`|`​​Diagnostic​Summary​.Category`|Multi-Select Picklist|0.M|While FHIR defines `documentReference.category` as a codeable concept, the Salesforce implementation is a picklist.|
|`subject`|`​​Diagnostic​Summary​.PatientId`|Maste-Detail: Account|1.1|The Salesforce implementation supports only patients as subjects of a document reference.|
|`date`|`​​Diagnostic​Summary​.Issued​Date​Time`|DateTime|0.1|N/A|
|`author`|`​​Diagnostic​Summary​Detail`|Object|0.M|The author information of a document reference is represented using the `DiagnosticSummaryDetail` child object. The `DetailRecordId` field references the author, the `DetailType`field specifies the child record type as Author, and the `DiagnosticSummaryId` field references the parent `DiagnosticSummary` record that represents the document reference.|
|`authenticator`|`​​Diagnostic​Summary​.Authenticator​Id`|Lookup: Healthcare Provider, Account, Contact, User|0.1|The Salesforce implementation doesn’t directly support practitionerRole or HealthcarePractitionerFacility records as authenticators.|
|`custodian`|`​​Diagnostic​Summary​.Custodian​Id`|Lookup: Account|0.1|N/A|
|`relatesTo​.code`|`​​Diagnostic​Summary​Detail​.Document​Relation​Type`|Picklist|0.M|The related document information of a document reference is represented using the `DiagnosticSummaryDetail` child object. The `DetailRecordId` field references the related document, the `Document​Relation​Type` field specifies the type of relation, the `DetailType`field specifies the child record type as Related Document, and the `DiagnosticSummaryId` field references the parent `DiagnosticSummary` record that represents the document reference.|
|`relatesTo​.target`|`​​Diagnostic​Summary​Detail​.Detail​Record`|Lookup: Diagnostic​Summary|0​.M|The related document information of a document reference is represented using the `DiagnosticSummaryDetail` child object. The `DetailRecordId` field references the related document, the `Document​Relation​Type` field specifies the type of relation, the `DetailType`field specifies the child record type as Related Document, and the `DiagnosticSummaryId` field references the parent `DiagnosticSummary` record that represents the document reference.|
|`description`|`​​Diagnostic​Summary.​Summary`|String|0.1|While F​HI​R defines `document​Reference.status​Reason` as a zero-to-many codeable concept, the Salesforce implementation is a zero-to-one picklist​.|
|`security​Label`|`​​Diagnostic​Summary.​Document​Security​Code`|Lookup: CodeSet​Bundle|0.1|N/A|
|`content​.attachment`|`​​Diagnostic​Summary​.Report​AttachmentId`|Lookup: Attachment|0.1|While FHIR defines documentReference.Content as a one-to-many resource, the Salesforce implementation is zero-to-one.|
|`content​.format`|`​​Diagnostic​Summary.​Document​Format​Code`|Lookup: CodeSet​|0.1|N/A|
|`context​.encounter`|`​​Diagnostic​Summary​Detail`|Object|0.M|The encounter context information of a document reference is represented using the `DiagnosticSummaryDetail` child object. The `DetailRecordId` field references the clincial encounter record, the `DetailType`field specifies the child record type as Clinical Encounter, and the `DiagnosticSummaryId` field references the parent `DiagnosticSummary` record that represents the document reference.|
|`context​.event`|N/​A|N/​A|N/​A|Not supported|
|`context​.period`|N/​A|N/​A|N/​A|Not supported|
|`context​.facility​Type`|N/​A|N/​A|N/​A|Not supported|
|`context​.practice​Setting`|N/​A|N/​A|N/​A|Not supported|
|`context​.source​Patient​Info`|N/​A|N/​A|N/​A|Not supported|
|`context​.related`|N/​A|N/​A|N/​A|Not supported|

## Sample Record Diagram

Here's a diagram that shows an example of how this resource is represented in Salesforce.

![A diagram that shows an example of how a document related to the patient Charles Green is represented in Salesforce.](https://developer.salesforce.com/media/shared/srd_hc_documentreference.png)

