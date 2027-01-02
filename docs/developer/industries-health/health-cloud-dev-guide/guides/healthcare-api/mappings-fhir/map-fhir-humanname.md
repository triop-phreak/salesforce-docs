---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 93b2e0bb8f59dce430825ef351b0a10184bdae26a1c043187329aa332daf86f9
title: Human​Name
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-humanname.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-fhir-humanname.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f065fb130b1078ba5c964ef669baf18073b60db23fab9b22199ab28d8c6e1245
products:
  - Life Sciences
---

# Human​Name

The `Human​Name` FHIR resource maps to the `Person​Name` object in Salesforce​.

## FHIR V4​.0 - Clinical ​Data Model Mapping

Here’s how the fields defined by FHIR for [Human​Name](https://www.hl7.org/fhir/datatypes.html#HumanName) map to the fields in Salesforce​.

|Human​Name Resource|Salesforce Field|​Type|Salesforce Cardinality|Notes|
|-------------------|----------------|-----|:--------------------:|-----|
|`family`|`Person​Name​.Last​Name`|String|0​.1|In cases where a person has a middle name, `Person​Name​.Last​Name` is supposed to store a combination of the middle name and the last name​.|
|`Given`|`Person​Name​.First​Name`|String|0​.1|While the cardinality defined by FHIR for `Human​Name​.Given` is zero-to-many, the Salesforce implementation in `Person​Name​.First​Name` is zero-to-one​.|
|`text`|`Person​Name​.Full​Name`|String|0​.1|N/A|
|`use`|`Person​Name​.​Name​Usage​Type`|​Dynamic picklist|0​.1|While FHIR defines `Human​Name​.use` as a code, Salesforce implements `Person​Name​.​Name​Usage​Type` as a dynamic picklist​.|
|`prefix`|`Person​Name​.Prefix`|String|0​.1|While the cardinality defined by FHIR for `Human​Name​.prefix` is zero-to-many, the Salesforce implementation in `Person​Name​.Prefix` is zero-to-one​.|
|`suffix`|`Person​Name​.Suffix`|String|0​.1|While the cardinality defined by FHIR for `Human​Name​.suffix` is zero-to-many, the Salesforce implementation in `Person​Name​.Suffix` is zero-to-one​.|
|`period`|`Person​Name​.Effective​Date`|​Date Time|0​.1|In Salesforce’s implementation, `Human​Name​.period` is split into two fields, `Person​Name​.Effective​Date` and `Person​Name​.End​Date`​.|
|`period`|`Person​Name​.End​Date`|​Date Time|0​.1|In Salesforce’s implementation, `Human​Name​.period` is split into two fields, `Person​Name​.Effective​Date` and `Person​Name​.End​Date`​.|

**See Also**  


-   [PersonName](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/fhir-r4-objects/hc-r4-api-objects-personname.md)

