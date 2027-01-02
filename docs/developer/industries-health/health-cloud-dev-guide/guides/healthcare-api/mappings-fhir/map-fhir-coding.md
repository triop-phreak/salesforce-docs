---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ded59ea98a25fdf13e6c7db5c3d99d8db4712cd5bf224b6d60711addc439dbcf
title: Coding
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-coding.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-fhir-coding.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 696c3eae7765295a84d57eb715eea0362aa6ae292a9ec18c6f437fd29091f229
products:
  - Life Sciences
---

# Coding

The `Coding` FHIR resource maps to the `CodeSet` object in Salesforce.

## FHIR V4.0 - Clinical Data Model Mapping

Here’s how the fields defined by FHIR for [Coding](https://www.hl7.org/fhir/datatypes.html#Coding) map to the fields in Salesforce.

|Coding Resource|Salesforce Field|Type|Salesforce Cardinality|Notes|
|---------------|----------------|----|:--------------------:|-----|
|`system`|`CodeSet​.Source​System`|String|0.1|FHIR defines `coding​.system` as a URI. However, the Salesforce implementation of `CodeSet​.Source​System` is a string because Salesforce doesn’t support the URI data type.|
|`version`|`CodeSet​.System​Version`|String|0.1|N/A|
|`code`|`CodeSet​.Code`|String|0.1|FHIR defines `coding​.code` as a code data type. However, the Salesforce implementation of `CodeSet​.Code` is a string because Salesforce doesn’t support the Code data type.|
|`display`|`CodeSet​.Name`|String|0.1|N/A|
|`user​Selected`|`CodeSet​.IsPrimary`|Boolean|0.1|N/A|

**See Also**  


-   [CodeSet](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/fhir-r4-objects/hc-r4-api-objects-codeset.md)

