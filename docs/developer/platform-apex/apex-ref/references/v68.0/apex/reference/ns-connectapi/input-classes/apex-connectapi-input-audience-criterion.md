---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66f2ab67f1af6d5ddb1e0cc73ab8b48ee59d3ae8117d11b97202dacb4fd43a51
title: ConnectApi.AudienceCriterionInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/input-classes/apex-connectapi-input-audience-criterion.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-audience-criterion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: be7f283e8466377ffd4c5a1f9595e06c2faff1d2e8ab9c616226296e7f41eda4
products:
  - Salesforce Platform
---

# ConnectApi.AudienceCriterionInput

Personalization audience criterion.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`criterion`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​AudienceCriterion​ValueInput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-input-audience-criterion-value.md)>|List of mappings of audience criteria fields and values.|Required when creating an audience<br/>Optional when updating an audience|48.0|
|`criterionNumber`|Integer|Number associated with the audience criterion in a formula. For example, (1 AND 2) OR 3. If unspecified, criteria are assigned numbers in the order that they’re added.|Optional|48.0|
|`criterionOperator`|[`ConnectApi.​AudienceCriteria​Operator`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiaudiencecriteriaoperator)|Operator used in the personalization audience criterion. Values are:<ul><li>`Contains`</li><li>`Equal`</li><li>`GreaterThan`</li><li>`GreaterThanOrEqual`</li><li>`Includes`</li><li>`LessThan`</li><li>`LessThanOrEqual`</li><li>`NotEqual`</li><li>`NotIncludes`</li><li>`StartsWith`</li></ul>|Required when creating an audience<br/>Optional when updating an audience|48.0|
|`criterionType`|[`ConnectApi.​AudienceCriteria​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiaudiencecriteriatype)|Type of personalization audience criterion. Values are:<ul><li>`Audience`—Criterion based on audience.</li><li>`Default`—Audience has no criteria.</li><li>`Domain`—Criterion based on domain.</li><li>`FieldBased`—Criterion based on object fields.</li><li>`GeoLocation`—Criterion based on location.</li><li>`Permission`—Criterion based on standard or custom permissions.</li><li>`Profile`—Criterion based on profile.</li></ul>|Required when creating an audience<br/>Optional when updating an audience|48.0|

**See Also**  


-   [ConnectApi.AudienceInput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/input-classes/apex-connectapi-input-audience.md)

