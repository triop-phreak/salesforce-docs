---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7fc38653cfb3168ef2c2c4efad33220022a6f046b2bc43fcf8115765e3346d4
title: ConnectApi.IntegratedApplicationBenefitsOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/apex-connectapi-output-integrated-application-benefits-output.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-connectapi-output-integrated-application-benefits-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: faf56aa4819a0dfbf291048cbd28c9e9ded1d41d2d5585dbfefdbe5a9e1efaa7
products:
  - Public Sector
---

# ConnectApi.IntegratedApplicationBenefitsOutputRepresentation

Detailed representation of the benefits eligibility evaluation response

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`benefits`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<`ConnectApi.IntegratedApplicationBenefitsListOutputRepresentation`>|List of benefits with their eligibility status and evaluation results|68.0|
|`errorMessage`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Contains error message if any occurred during benefits eligibility computation|68.0|

