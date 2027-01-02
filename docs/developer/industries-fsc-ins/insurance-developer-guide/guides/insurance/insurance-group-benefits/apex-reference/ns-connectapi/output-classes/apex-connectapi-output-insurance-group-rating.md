---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ab8f8a573bd8cdcfab9615a40667520889e05874321a0e15da672210d4a306d
title: ConnectApi.InsuranceGroupRatingOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-group-rating.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-group-rating.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 05b9e27d03a428458e43f6b0b7c37cc15f26762101bfa020215738e474e83462
products:
  - Insurance
---

# ConnectApi.InsuranceGroupRatingOutputRepresentation

Output representation for the group benefits rating process.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.ErrorOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|List of errors that are encountered during the rating process.|65.0|
|`isSuccess`|Boolean|Indicates whether the group rating process is successful (`true`) or not (`false`).|65.0|

