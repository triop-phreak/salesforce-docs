---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d70d938f80e9178b2593667917053c4f48ece2b4602d473ef53895bf3f8ab3b4
title: ConnectApi.AbstractNBAAction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-abstract-n-b-a-action.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-abstract-n-b-a-action.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c823ac4b464f659920e0898a9495abd19ffa58cd619f8a87e9242aa8eebc3706
products:
  - Salesforce Platform
---

# ConnectApi.AbstractNBAAction

A recommended action of recommendation strategy.

This class is abstract.

Superclass of [ConnectApi.NBAFlowAction](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-n-b-a-flow-action.md).

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`parameters`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.NBAActionParameter`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-n-b-a-action-paramete.md)>|List of parameters to pass to the action.|45.0|
|`type`|[`ConnectApi.​NBAActionType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapinbaactiontype)|Type of action. Values are:<ul><li>`Flow`—Automated process tool with multiple subtypes.</li></ul>|45.0|

**See Also**  


-   [ConnectApi.NBARecommendation](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-n-b-a-recommendation.md)

