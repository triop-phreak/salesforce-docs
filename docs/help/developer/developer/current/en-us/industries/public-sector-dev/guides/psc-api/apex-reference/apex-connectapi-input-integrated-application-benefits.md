---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9206307bca486297ddb221464ad1a648857fdaf5d2aa51bce485c492077c057
title: ConnectApi.IntegratedApplicationBenefitsInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/apex-connectapi-input-integrated-application-benefits.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-connectapi-input-integrated-application-benefits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c6539551311f71ba758040780d98b87afc9531edc86bc5e6dbbf8386f6b3bb98
products:
  - Public Sector
---

# ConnectApi.IntegratedApplicationBenefitsInputRepresentation

Holds the information required to compute the eligibility of benefits list

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`contextInfo`|`ContextInfoInputRepresentation`|The context information used to add details to the context.|Optional|68.0|
|`parameters`|`Object`|The input parameters passed to the expression sets.|Optional|68.0|
|`sourceRecordId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|The ID of the source record that invoked the API.|Required|68.0|

