---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdd3b812e89d648adef6799225930dd7724cd9ad5fcbf98449a5b424183bb223
title: Attachment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-attachment.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-fhir-attachment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7127177dd5303e8c14820c09be834a3bba41c42dff9f1b69a9411fae45f45c28
products:
  - Life Sciences
---

# Attachment

The `Attachment` FHIR resource maps to the `Attachment` object in Salesforce.

## FHIR V4.0 - Clinical Data Model Mapping

Here’s how the fields defined by FHIR for [Attachment](https://www.hl7.org/fhir/datatypes.html#Attachment) map to the fields in Salesforce.

|Attachment Resource|Salesforce Field|Type|Salesforce Cardinality|Notes|
|-------------------|----------------|----|:--------------------:|-----|
|`content​Type`|`Attachment​.Content​Type`|String|0.1|FHIR defines `Attachment​.use` as a code set. However, the Salesforce implementation of `Attachment​.Content​Type` is a string.|
|`language`|`Diagnostic​Summary​.Attachment​Language`|String|0.1|FHIR defines `Attachment​.use` as a code set. However, the Salesforce implementation of `Diagnostic​Summary​.Attachment​Language` is a string.|
|`data`|`Attachment​.Body`|Base64|0.1|N/A|
|`url`|N/A|N/A|N/A|Not supported|
|`size`|`Attachment​.Body​Length`|Double|0.1|N/A|
|`hash`|N/A|N/A|N/A|Not supported|
|`title`|`Attachment​.Name`|String|0.1|N/A|
|Creation|`Attachment​.Created​Date`|Date​Time|0.1|N/A|

