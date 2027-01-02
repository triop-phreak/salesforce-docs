---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ae57586b3e385eabaa37c1048eb88bb1a4fb6727834cd7cd7544f72591f17c73
title: DiagnosticReport
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-diagnosticreport.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-fhir-diagnosticreport.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f9f2ad83e5e1874dff6717241994c5fa599c80fa12e87de79afb7d1b9002885
products:
  - Life Sciences
---

# DiagnosticReport

The `diagnostic​Report` FHIR resource maps to the `Diagnostic​Summary​` object in Salesforce.

## FHIR V4.0 - Clinical​ Data Model Mapping

Here’s how the fields defined by FHIR for [diagnostic​Report](https://www.hl7.org/fhir/diagnosticreport.html) map to the fields in Salesforce.

|Diagnostic Report Resource|Salesforce Field|Type|Salesforce Cardinality|Notes|
|--------------------------|----------------|----|:--------------------:|-----|
|`identifier`|`Identifier`|Object|0.M|The identifier information for a diagnostic summary is represented as `Identifier` records that reference the `Diagnostic​Summary​` record using their `Identifier​.Parent​RecordId` field.|
|`basedOn`|`Diagnostic​Summary​.Based​OnId`|Polymorphic Lookup: `Medication​Statement`, `Clinical​Service​Request`|0.1|While FHIR defines `diagnostic​Report​.basedOn` as a zero-to-many reference, the Salesforce implementation is a zero-to-one text field.<br/> Only references to medication statement and clinical service request records are supported.|
|`status`|`Diagnostic​Summary​.Status`|Picklist|1.1|While FHIR defines `diagnostic​Report​.status` as a reference to code set bundle, the Salesforce implementation is a picklist.|
|`category`|`Diagnostic​Summary​.Category`|Multi-Select Picklist|0.M|While FHIR defines `diagnostic​Report​.category` as a reference to code set bundle, the Salesforce implementation is a multi-select picklist.|
|`code`|`Diagnostic​Summary​.​CodeId`|Lookup: `​CodeSet​Bundle`|1.1|N/A|
|`subject`|`Diagnostic​Summary​.PatientId`|Master-Detail: `Account`|1.1|The Salesforce implementation of `diagnostic​Report​.subject` supports references to only patients.|
|`encounter`|`Diagnostic​Summary​.Clinical​EncounterId`|Lookup: `Clinical​Encounter`|0.1|N/A|
|`effective​.effective​Date​Time`|`Diagnostic​Summary​.Effective​Start​Date​Time`|Date​Time|0.1|N/A|
|`effective​.effective​Period`|`Diagnostic​Summary​.Effective​Start​Date​Time`|Date​Time|0.1|Because Salesforce doesn’t support a native period data type, the `diagnostic​Report​.effective​.effective​Period` field is flattened into a set of start date and end date fields.|
|`effective​.effective​Period`|`Diagnostic​Summary​.Effective​End​Date​Time`|Date​Time|0.1|Because Salesforce doesn’t support a native period data type, the `diagnostic​Report​.effective​.effective​Period` field is flattened into a set of start date and end date fields.|
|`issued`|`Diagnostic​Summary​.Issued​Date​Time`|Date​Time|0.1|Because Salesforce doesn’t support a native instant data type, the `diagnostic​Report​.issued` FHIR resource is implemented as a date time field in Salesforce.|
|`performer`|`Diagnostic​Summary​.IssuedById`|Lookup: `Care​Performer`|0.1|While FHIR defines `diagnostic​Report​.performer` as a zero-to-many resource, the Salesforce implementation is a zero-to-one reference to `Care​Performer`.|
|`resultsInterpreter`|`Diagnostic​Summary​.Interpreted​ById`|Lookup: `Care​Performer`|0.1|While FHIR defines `diagnostic​Report​.results​Interpreter` as a zero-to-many resource, the Salesforce implementation is a zero-to-one reference to `Care​Performer`.|
|`specimen`|N/A|N/A|N/A|Not supported|
|`result`|`Diagnostic​Summary​.Care​Observation​Id`|Lookup: `Care​Observation`|0.1|While FHIR defines `diagnostic​Report​.result` as a zero-to-many resource, the Salesforce implementation is a zero-to-one reference to `Care​Observation`.|
|`imaging​Study`|N/A|N/A|N/A|Not supported|
|`media​.comment`|`Diagnostic​Summary​.ImageComments1`|String|0.1|The zero-to-many `diagnostic​Report​.media` resource is flattened to five separate zero-to-one text fields and five separate zero-to-one URL fields in the Salesforce implementation.|
|`media​.comment`|`Diagnostic​Summary​.ImageComments2`|String| |The zero-to-many `diagnostic​Report​.media` resource is flattened to five separate zero-to-one text fields and five separate zero-to-one URL fields in the Salesforce implementation.|
|`media​.comment`|`Diagnostic​Summary​.ImageComments3`|String|0.1|The zero-to-many `diagnostic​Report​.media` resource is flattened to five separate zero-to-one text fields and five separate zero-to-one URL fields in the Salesforce implementation.|
|`media​.comment`|`Diagnostic​Summary​.ImageComments4`|String|0.1|The zero-to-many `diagnostic​Report​.media` resource is flattened to five separate zero-to-one text fields and five separate zero-to-one URL fields in the Salesforce implementation.|
|`media​.comment`|`Diagnostic​Summary​.ImageComments5`|String|0.1|The zero-to-many `diagnostic​Report​.media` resource is flattened to five separate zero-to-one text fields and five separate zero-to-one URL fields in the Salesforce implementation.|
|`media​.link`|`Diagnostic​Summary​.ImageUrl1`|URL|0.1|The zero-to-many `diagnostic​Report​.media` resource is flattened to five separate zero-to-one text fields and five separate zero-to-one URL fields in the Salesforce implementation.|
|`media​.link`|`Diagnostic​Summary​.ImageUrl2`|URL|0.1|The zero-to-many `diagnostic​Report​.media` resource is flattened to five separate zero-to-one text fields and five separate zero-to-one URL fields in the Salesforce implementation.|
|`media​.link`|`Diagnostic​Summary​.ImageUrl3`|URL|0.1|The zero-to-many `diagnostic​Report​.media` resource is flattened to five separate zero-to-one text fields and five separate zero-to-one URL fields in the Salesforce implementation.|
|`media​.link`|`Diagnostic​Summary​.ImageUrl4`|URL|0.1|The zero-to-many `diagnostic​Report​.media` resource is flattened to five separate zero-to-one text fields and five separate zero-to-one URL fields in the Salesforce implementation.|
|`media​.link`|`Diagnostic​Summary​.ImageUrl5`|URL|0.1|The zero-to-many `diagnostic​Report​.media` resource is flattened to five separate zero-to-one text fields and five separate zero-to-one URL fields in the Salesforce implementation.|
|`conclusion`|`Diagnostic​Summary​.Summary`|String|0.1|N/A|
|`conclusion​Code`|`Diagnostic​Summary​.Summary​CodeId`|Lookup: `​CodeSet​Bundle`|0.1|While FHIR defines `diagnostic​Report​.conclusion​Code` as a zero-to-many resource, the Salesforce implementation is a zero-to-one reference.|
|`presented​Form`|N/A|N/A|N/A|Not supported|

## Sample Record Diagram

Here's a diagram that shows an example of how this resource is represented in Salesforce.

![A diagram that shows how a daignostic report for the patient Charles Green is represented in Salesforce.](https://developer.salesforce.com/media/shared/srd_hc_diagnosticreport.png)

**See Also**  


-   [DiagnosticSummary](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/fhir-r4-objects/hc-r4-api-objects-diagnosticsummary.md)

