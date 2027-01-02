---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed62c2398fec34ce991da528079fcef730ed0e502274007d29410d5dae4ad95a
title: FHIR Identifier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-fhir-identifier-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-identifier-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7553a7894326f4487165fba2710f8783f3c33be074d6debba49df6d626daaf24
products:
  - Life Sciences
---

# FHIR Identifier

The output representation of the Identified records created to represent an identifier value.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`additional​Information`|[Custom Field Value](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-custom-field-value-output.md)[]|The data stored in any custom fields as specified in the input request.|Small, 53.0|53.0|
|`assigner`|[FHIR Reference](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-reference-output.md)|The authorized body that issued the identifier, specified as a reference to an Account record.|Small, 53.0|53.0|
|`message`|String|A message with any errors that can encounter while processing the request.|Small, 53.0|53.0|
|`periodEnd`|String|The date and time until when the Identifier is active, recorded in DateTime format.|Small, 53.0|53.0|
|`periodStart`|String|The date and time from when the Identifier is active, recorded in DateTime format.|Small, 53.0|53.0|
|`salesforceId`|String|The Salesforce ID of the Identifier record created to store the identifier value.|Small, 53.0|53.0|
|`sourceSystem`|String|The source system from which the identifier record was brought into Salesforce.|Small, 53.0|53.0|
|`sourceSystemId`|String|The identifier of the identifier record in its source system|Small, 53.0|53.0|
|`sourceSystemModifiedDate`|String|The date and time when the identifier record was last modified in its source system.|Small, 53.0|53.0|
|`type`|[FHIR Codeable Concept](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-codeable-concept-output.md)|The system-defined code that represents the type of ID the identifier record is.|Small, 53.0|53.0|
|`use`|String|The usage type of the Identifier.|Small, 53.0|53.0|
|`value`|String|The ID value of the Identifier.|Small, 53.0|53.0|

