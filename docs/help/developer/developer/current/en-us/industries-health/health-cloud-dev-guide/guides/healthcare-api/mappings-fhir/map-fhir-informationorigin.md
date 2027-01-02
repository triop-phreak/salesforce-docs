---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c4ccdb665f8284c63d1d1352d23c02f792b2c26b1dc477a21df72a78a2f07f2
title: InformationOrigin
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-informationorigin.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-fhir-informationorigin.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3d8b246d2a5e760bf250152ef2a21d3b8e79c1138f39fa124b1331359d1c79a4
products:
  - Life Sciences
---

# InformationOrigin

The CRDMetricData FHIR resource maps to the AssessmentQuestionResponse object.

## FHIR V4.0 - Discovery Framework Data Model Mapping

Here’s how the fields defined by FHIR for [InformationOrigin](https://build.fhir.org/ig/HL7/davinci-dtr/StructureDefinition-information-origin.html) map to the fields in Salesforce.

|informationorigin element|Salesforce Field|Type|Salesforce Cardinality|Notes|
|-------------------------|----------------|----|:--------------------:|-----|
|`extension:source.value[x]`|`AssessmentQuestionResponse.OriginType`|Picklist|0.1|N/A|
|`extension:author`|`AssessmentQuestionResponse.ReviewerId`|Reference: Account, Contact, Healthcare Provider, User|0.1|N/A|
|`extension:author.extension:role`|`AssessmentQuestionResponse.ReviewerRoleId`|Reference: Code Set, Code Set Bundle|0.M|N/A|

