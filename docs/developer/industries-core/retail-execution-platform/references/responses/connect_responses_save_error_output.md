---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a86ba4de9c8775305ce93974cc48716add934b1a2b3d18a67d6058a3df740a99
title: Save Error Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/responses/connect_responses_save_error_output.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/connect_responses_save_error_output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddf3f572bb3204be8712f58399d6dc2927bb75fe03efec7d9e084552b94209d8
products:
  - Consumer Goods
---
# Save Error Output

Represents a per-indicator error from the save operation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`indicatorDefinitionId`|String|Stores the AssessmentIndicatorDefinition.Id of the failed indicator.|68.0|
|`productId`|String|Stores the Product2.Id of the failed indicator. The value is null for store check answers.|68.0|
|`errorCode`|String|Provides the error classification code.|68.0|
|`message`|String|Provides the human-readable error description.|68.0|
