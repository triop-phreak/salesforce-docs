---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1468de716858715513952a37f59690ec56d8190f32f7ec9e474e1785e2303ccc
title: Identifier
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-identifier.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-fhir-identifier.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bcd84d1f4e7bb216567a11ab468ab97b8c9d2aacf103189e00a0dbf39b308be5
products:
  - Life Sciences
---

# Identifier

The `Identifier` FHIR resource maps to the `Identifier` object in Salesforce.

## FHIR V4.0 - Clinical Data Model Mapping

Here’s how the fields defined by FHIR for [Identifier](https://www.hl7.org/fhir/datatypes.html#Identifier) map to the fields in Salesforce.

|Identifier Resource|Salesforce Field|Type|Salesforce Cardinality|Notes|
|-------------------|----------------|----|:--------------------:|-----|
|`use`|`Identifier​.IdUsage​Type`|Picklist|0.1|FHIR defines `identifier​.use` as a code set. However, the Salesforce implementation of `Identifier​.IdUsage​Type` is a dynamic picklist because of the limited list of possible values.|
|`type`|`Identifier​.IdTypeId`|Polymorphic Lookup: `CodeSet`, `CodeSet​Bundle`|0.1|N/A|
|`system`|`Identifier​.Source​System`|String|0.1|FHIR defines `identifier​.system` as a URI. However, the Salesforce implementation of `Identifier​.Source​System` is a string because Salesforce doesn’t support the URI data type.|
|`value`|`Identifier​.IdValue`|String|0.1|N/A|
|`period`|`Identifier​.Effective​Date`|DateTime|0.1|In Salesforce’s implementation, `identifier​.period` is split into two fields, `Identifier​.Effective​Date` and `Identifier​.End​Date`.|
|`period`|`Identifier​.End​Date`|DateTime|0.1|In Salesforce’s implementation, `identifier​.period` is split into two fields, `Identifier​.Effective​Date` and `Identifier​.End​Date`.|
|`assigner`|`Identifier​.Issuing​Authority​Id`|Lookup: `Account`|0.1|N/A|

**See Also**  


-   [Identifier](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/fhir-r4-objects/hc-r4-api-objects-identifier.md)

