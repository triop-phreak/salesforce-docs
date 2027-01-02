---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e9f3e8960d8c82f44602804519d0811d45c2b9221b5c2a6485bf682f58cb46c
title: ConnectApi.IntegratedApplicationBenefitAmountsInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/apex-connectapi-input-integrated-application-benefit-amounts.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-connectapi-input-integrated-application-benefit-amounts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13d083e2adfb9264d67345518dce2f2036ca66ee015e88395d966ff1c7f2712e
products:
  - Public Sector
---

# ConnectApi.IntegratedApplicationBenefitAmountsInputRepresentation

Holds the information required to compute the benefit amounts for the selected benefits

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`contextInfo`|`ContextInfoInputRepresentation`|The context information used to add details to the context.|Optional|68.0|
|`parameters`|`Object`|input parameters to the expression sets.|Optional|68.0|
|`selectedBenefitIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<`String`>|A list of Salesforce IDs for the benefits the applicant selected for the amount calculation. If not provided, the API returns an empty benefits array.|Optional|68.0|
|`sourceRecordId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|The ID of the source record that invoked the API.|Optional|68.0|

