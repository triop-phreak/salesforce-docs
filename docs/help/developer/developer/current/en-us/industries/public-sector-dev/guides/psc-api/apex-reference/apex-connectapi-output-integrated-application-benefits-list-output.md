---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3fe40e2c0665df52cd59f2dde022fc9edc45c4abc0dc870a43da2966b574a8b1
title: ConnectApi.IntegratedApplicationBenefitsListOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/apex-connectapi-output-integrated-application-benefits-list-output.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-connectapi-output-integrated-application-benefits-list-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 022533fc46c6c0165218ecd08275730834709d50e43a66f5547d5bf61bb65cff
products:
  - Public Sector
---

# ConnectApi.IntegratedApplicationBenefitsListOutputRepresentation

Detailed representation of benefits list with eligibility

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`benefitDescription`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Detailed information about the benefit.|68.0|
|`benefitId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Salesforce Id of the benefit.|68.0|
|`benefitName`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|Name of the benefit.|68.0|
|`eligibilityStatus`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|The eligibility status of the benefit for the given applicant information. Valid values are `ELIGIBLE`, `INELIGIBLE`, `INSUFFICIENT_DATA`, and `ERROR`.|68.0|
|`evaluationOutputs`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<`ConnectApi.EvaluationOutputVariables`>|The other output info from expression set execution.|68.0|
|`message`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|A message explaining the reason for the eligibility status.|68.0|

