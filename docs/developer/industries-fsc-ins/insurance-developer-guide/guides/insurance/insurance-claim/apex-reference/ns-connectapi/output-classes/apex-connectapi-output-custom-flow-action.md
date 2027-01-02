---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 087c467b7e69f8b8c030dfa25407d636f18a7a271ad763d00abb7ebff9abfd84
title: ConnectApi.CustomFlowActionRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-custom-flow-action.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-custom-flow-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9e344f84f221490bd7357130ec808b4a00a4100e8675a892fef06981f39b93f
products:
  - Insurance
---

# ConnectApi.CustomFlowActionRepresentation

Output representation of a custom flow action configured for a claim coverage payment detail status.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`apiName`|String|API name of the flow. Returned only when the user can run the flow.|68.0|
|`canRun`|Boolean|Indicates whether the current user can run the flow (`true`) or not (`false`).|68.0|
|`flowId`|String|ID of the flow record configured as the custom action.|68.0|
|`label`|String|Label of the flow. Returned only when the user can run the flow.|68.0|
