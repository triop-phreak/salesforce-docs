---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c2ada97863ab144ef2f9745331a386d589e4c74609f51b6ad55e186d0ef738b
title: ConnectApi.AudienceInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-audience.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-audience.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5a3ed96821421546d1ed5ad5081655ec1368bbc658e0acdf742f1b4c6897fc7
products:
  - Salesforce Platform
---

# ConnectApi.AudienceInput

A personalization audience.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`criteria`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​AudienceCriterion​Input`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-audience-criterion.md)>|List of audience criteria to update or add. An audience can have up to 100 criteria.|Required when creating an audience<br/>Optional when updating an audience|48.0|
|`customFormula`|String|Custom formula for the audience criteria. For example, (1 AND 2) OR 3.|Required when creating an audience with the `formulaFilterType` set to `CustomLogicMatches`<br/>Optional, otherwise|48.0|
|`formulaFilterType`|[`ConnectApi.​FormulaFilterType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiformulafiltertype)|Formula filter type for the personalization audience. Values are:<ul><li>`AllCriteriaMatch`—All audience criteria are true (AND operation).</li><li>`AnyCriterionMatches`—Any audience criterion is true (OR operation).</li><li>`CustomLogicMatches`—Audience criteria match the custom formula (for example, (1 AND 2) OR 3).</li></ul>|Required when creating an audience<br/>Optional when updating an audience|48.0|
|`name`|String|Name of the audience.|Required when creating an audience<br/>Optional when updating an audience|48.0|

