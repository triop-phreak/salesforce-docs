---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a17c64982547dda89ebff4efb376c652c8c90051772fc4b56f9b313d98ca9335
title: Codeable​Concept
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-codeableconcept.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-fhir-codeableconcept.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 61b54352b5b5919e8746e552ba840ff071c554c9534bec7e53fc668ab1d76058
products:
  - Life Sciences
---

# Codeable​Concept

The `Codeable​Concept` FHIR resource maps to the `CodeSet​BundleBundle` object in Salesforce.

## FHIR V4.0 - Clinical Data Model Mapping

Here’s how the fields defined by FHIR for [Codeable​Concept](https://www.hl7.org/fhir/datatypes.html#CodeableConcept) map to the fields in Salesforce.

|Codeable Concept Resource|Salesforce Field|Type|Salesforce Cardinality|Notes|
|-------------------------|----------------|----|:--------------------:|-----|
|`coding`|`CodeSet​Bundle.CodeSet1Id`, `CodeSet​Bundle.CodeSet2Id`, `CodeSet​Bundle.CodeSet3Id`,… and `CodeSet​Bundle.CodeSet15Id`|Lookup: `CodeSet`|0.1|FHIR defines `Codeable​​Concept.coding` as a zero-to-many reference. However, the Salesforce implementation has flattened this into fifteen zero-to-one references to `CodeSet`|
|`text`|`CodeSet​Bundle.Name`|String|0.1|N/A|

**See Also**  


-   [CodeSetBundle](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/fhir-r4-objects/hc-r4-api-objects-codesetbundle.md)

