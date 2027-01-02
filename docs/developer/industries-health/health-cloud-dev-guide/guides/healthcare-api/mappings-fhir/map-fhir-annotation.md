---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa36eee9fb5c57c211dd9ca47d9089e979c9b5dc5033d9f623375a02f2815d03
title: Annotation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-annotation.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-fhir-annotation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eb197b75a354bfa05db82e41efdfa50bd5bdb61aa13889d76b22a162d637aa7a
products:
  - Life Sciences
---

# Annotation

The `Annotation` FHIR resource maps to the `AuthorNote​` object in Salesforce.

## FHIR V4.0 - Clinical Data Model Mapping

Here’s how the fields defined by FHIR for [Annotation](https://www.hl7.org/fhir/datatypes.html#Annotation) map to the fields in Salesforce.

|Annotation Resource|Salesforce Field|Type|Salesforce Cardinality|Notes|
|-------------------|----------------|----|:--------------------:|-----|
|`author​.author​Reference`|`Author​Note​.AuthorId`|Lookup: Account, Contact, Healthcare​Provider|0.1|N/A|
|`author​.author​String`|`Author​Note​.Author​Name`|String|0.1|N/A|
|`time`|`Author​Note​.Authored​DateTime`|DateTime|0.1|N/A|
|`text`|`Activity​Timing​.Note​Text`|Double|0.1|N/A|

