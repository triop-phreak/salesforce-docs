---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be24f637651ce6fe96fbc9fa1257cae62f947e2807f1c8b215db13947c2876c5
title: ConnectApi.IntegratedApplicationBenefitAmountsOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/apex-connectapi-output-integrated-application-benefit-amounts-output.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-connectapi-output-integrated-application-benefit-amounts-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f535a7254fa2cebdbc171df002d97d08d88cc8af8b1fe22e3a0b522fd5901436
products:
  - Public Sector
---

# ConnectApi.IntegratedApplicationBenefitAmountsOutputRepresentation

Detailed representation of the benefit amounts computation response for the selected benefits

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`benefits`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<`ConnectApi.IntegratedApplicationBenefitAmountsListOutputRepresentation`>|An array of benefit properties.|68.0|
|`errorMessage`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|The error message returned if an error occurs during the benefits eligibility computation.|68.0|

