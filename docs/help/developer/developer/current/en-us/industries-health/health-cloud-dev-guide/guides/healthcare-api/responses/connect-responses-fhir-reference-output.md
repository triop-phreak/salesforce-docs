---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 743db276cd5e4da13cd06eec7a89d59d9dbfa05264bdbdec11b22ac4edab0e8c
title: FHIR Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/responses/connect-responses-fhir-reference-output.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-responses-fhir-reference-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78f191b213029342d433ee64af8bf24c715a9a29d1c38c58fe5e95e23d0c2e87
products:
  - Life Sciences
---

# FHIR Reference

The output representation of the FHIR reference values.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`accountContact​RelationId`|String|The Salesforce ID of junction record. This record is created to connect a person’s person account record with the person account record of an associated person, such as a contact party or practitioner.|Small, 53.0|53.0|
|`contactContact​RelationId`|String|The Salesforce ID of junction record. This record is created to connect a person’s person account record with the business account record of an associated organization, such as an issuer or a managing organization.|Small, 53.0|53.0|
|`message`|String|A message with any errors that can encounter while processing the request.|Small, 53.0|53.0|
|`referenceId`|String|The source system ID of the person or organization referenced.|Small, 53.0|53.0|
|`referenceResource`|String|The FHIR resource type of the referenced entity, for instance practitioner or organization.|Small, 53.0|53.0|
|`relationship`|String|The relationship between the patient and the healthcare provider or the managing organization, stored using Reciprocal Roles records.|Small, 53.0|53.0|
|`salesforceId`|String|The Salesforce ID of the record that represents the referenced person or organization.|Small, 53.0|53.0|

