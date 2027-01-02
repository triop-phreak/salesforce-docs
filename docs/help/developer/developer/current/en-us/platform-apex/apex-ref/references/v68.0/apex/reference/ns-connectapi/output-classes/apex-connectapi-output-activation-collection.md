---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b8b38622c22063dec17f6419bc260c45cc79f40c1eb24db5c29092c64a9c8ac
title: ConnectApi.ActivationCollection
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-activation-collection.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-activation-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e378a99d745409f009288c594174517e224cc1973a764f89f4cacef9d4d13d9e
products:
  - Salesforce Platform
---

# ConnectApi.ActivationCollection

Represents a collection of activations.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`activations`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md#list-class)\<[`ConnectApi.​ActivationRepresentation`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-activation.md)>|List of activations.|60.0|
|`batchSize`|Integer|Number of results returned. If unspecified, the default value is `20`.|60.0|
|`offset`|Integer|Number of records to skip for the next request.|60.0|
|`orderByExpression`|String|Sort order for the result set.|60.0|

**See Also**  


-   [getActivations()](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpactivation-static-methods.md#getactivations)
-   [getActivationsPaginated(batchSize, offset, orderBy, filters)](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/classes/apex-connectapi-cdpactivation-static-methods.md#getactivationspaginatedbatchsize-offset-orderby-filters)

