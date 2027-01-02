---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 52bd6f331ee459441fb5cda8d95452ce5b4d0b1c6dc0c424e2e7e01828e5242f
title: ConnectApi.Audience
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-audience.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-audience.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 725dccadb12be0ffdef3f8bbdca281f8768d1a2828eeab87206f3b585d132fd3
products:
  - Salesforce Platform
---

# ConnectApi.Audience

A personalization audience.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`criteria`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​AudienceCriteria​Detail`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-audience-criteria-details.md)>|Criteria details for the audience.|48.0|
|`customFormula`|String|Custom formula for the audience criteria. For example, (1 AND 2) OR 3.|48.0|
|`formulaFilterType`|[`ConnectApi.​FormulaFilterType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiformulafiltertype)|Formula filter type for the personalization audience. Values are:<ul><li>`AllCriteriaMatch`—All audience criteria are true (AND operation).</li><li>`AnyCriterionMatches`—Any audience criterion is true (OR operation).</li><li>`CustomLogicMatches`—Audience criteria match the custom formula (for example, (1 AND 2) OR 3).</li></ul>|48.0|
|`id`|String|ID of the audience.|48.0|
|`name`|String|Name of the audience.|48.0|
|`targets`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​AudienceTarget​Assignment`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-audience-target-assignment.md)>|Target assignments for the audience.|48.0|
|`url`|String|URL to this audience.|48.0|

**See Also**  


-   [ConnectApi.AudienceCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-audience-collection.md)

