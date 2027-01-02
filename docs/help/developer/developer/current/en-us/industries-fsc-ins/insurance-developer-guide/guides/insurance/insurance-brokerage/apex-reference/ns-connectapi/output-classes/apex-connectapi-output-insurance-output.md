---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0f88b3926028347aa413429e081de5b71d6933d13a4fbb8d06790131beef8da2
title: ConnectApi.InsuranceOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7d1dbc3f448be08fdece945d8178c5002e53cfb32a80ad679fdbc9f5c6d0137
products:
  - Insurance
---

# ConnectApi.InsuranceOutputRepresentation

Output representation details of the bulk operations of the insurance policies.

This class is abstract.

Superclass of [ConnectApi.InsurancePolicyBulkOutputRepresentation](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-policy-bulk-output.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<`ConnectApi.ErrorResponseRepresentation`>|List of the errors encountered during the processing of the API request.|63.0|
|`message`|String|Status message of the API execution.|63.0|
|`status`|String|Status of the API execution. Valid values are:<ul><li>`Success`</li><li>`Fail`</li></ul>|63.0|

