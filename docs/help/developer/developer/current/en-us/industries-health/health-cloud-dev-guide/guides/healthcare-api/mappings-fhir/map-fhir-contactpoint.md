---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 539ba9d5217052e11df2189f52f265a5620dbbe1310ef1909ba793554a7bbc1f
title: ContactPoint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/mappings-fhir/map-fhir-contactpoint.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/map-fhir-contactpoint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2bbcdc0d6e5b90c07499029e2025488f12826153420ccf20bb5c75da105f466a
products:
  - Life Sciences
---

# ContactPoint

The `ContactPoint` FHIR resource maps to the `Contact​Point​Phone​` object in Salesforce.

## FHIR V4.0 - Clinical Data Model Mapping

Here’s how the fields defined by FHIR for [ContactPoint](https://www.hl7.org/fhir/datatypes.html#ContactPoint) map to the fields in Salesforce.

|Contact Point Resource|Salesforce Field|​Type|Salesforce Cardinality|Notes|
|----------------------|----------------|-----|:--------------------:|-----|
|`system`|`Contact​Point​Phone​.Phone​Type`|Picklist|0.1|While FHIR defines `contact​Point​​.system` as a reference to a code set bundle, the Salesforce implementation is a picklist.|
|`value`|`Contact​Point​Phone​.Telephone​Number`|Phone|0.1|While FHIR defines `contact​Point​​.value` as a string, `Contact​Point​Phone​.Telephone​Number` is a phone data type.|
|`value`|`Contact​Point​Phone​.Area​Code`|String|0.1|N/A|
|`value`|`Contact​Point​Phone​.Extension​Number`|String|0.1|N/A|
|`value`|`Contact.​Email`|​Email|0.1|While FHIR defines `contact​Point​​.value` as a string, `Contact.​Email` is an email data type.|
|`use`|`Contact​Point​Phone​.Usage​Type`|Picklist|0.1|While FHIR defines `contact​Point​​.use` as a code, the Salesforce implementation is a picklist.|
|`use`|`Contact​Point​Email​.Usage​Type`|Picklist|0.1|While FHIR defines `contact​Point​​.use` as a code, the Salesforce implementation is a picklist.|
|`rank`|`Contact​Point​Phone​.Preference​Rank`|Double|0.1|N/A|
|`rank`|`Contact​Point​Email​.Preference​Rank`|Double|0.1|N/A|
|`period`|`Contact​Point​Phone​.Active​From​Date​`|​Date​|0.1|Because Salesforce doesn’t support a native period data type, the Salesforce implementation of `contact​Point​​.period` is flattened to a set of from and to dates.|
|`period`|`Contact​Point​Phone​.Active​To​​Date​`|​Date​|0.1|Because Salesforce doesn’t support a native period data type, the Salesforce implementation of `contact​Point​​.period` is flattened to a set of from and to dates.|
|`period`|`Contact​Point​Email​.Active​From​Date​`|​Date​|0.1|Because Salesforce doesn’t support a native period data type, the Salesforce implementation of `contact​Point​​.period` is flattened to a set of from and to dates.|
|`period`|`Contact​Point​Email​.Active​To​​Date​`|​Date​|0.1|Because Salesforce doesn’t support a native period data type, the Salesforce implementation of `contact​Point​​.period` is flattened to a set of from and to dates.|

