---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d634bda708940adfc79970355e408e9d631c9a4c49f2c841124ff0f18e9048b8
title: ConnectApi.AudienceCriteriaDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-audience-criteria-details.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-audience-criteria-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4da9867e7347d59b3545e1f6cd5075a8d2a36f193f9e6b376784b9d447369d70
products:
  - Salesforce Platform
---

# ConnectApi.AudienceCriteriaDetail

Personalization audience criteria.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`criterion`|[List](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/list/apex-methods-system-list.md)\<[`ConnectApi.​AudienceCriterion​Detail`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-audience-criterion-details.md)>|List of mappings of audience criteria fields and values.|48.0|
|`criterionNumber`|Integer|Number associated with the audience criterion in a formula. For example, (1 AND 2) OR 3. If unspecified, criteria are assigned numbers in the order that they’re added.|48.0|
|`criterionOperator`|[`ConnectApi.​AudienceCriteria​Operator`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiaudiencecriteriaoperator)|Operator used in the personalization audience criterion. Values are:<ul><li>`Contains`</li><li>`Equal`</li><li>`GreaterThan`</li><li>`GreaterThanOrEqual`</li><li>`Includes`</li><li>`LessThan`</li><li>`LessThanOrEqual`</li><li>`NotEqual`</li><li>`NotIncludes`</li><li>`StartsWith`</li></ul>|48.0|
|`criterionType`|[`ConnectApi.​AudienceCriteria​Type`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiaudiencecriteriatype)|Type of personalization audience criterion. Values are:<ul><li>`Audience`—Criterion based on audience.</li><li>`Default`—Audience has no criteria.</li><li>`Domain`—Criterion based on domain.</li><li>`FieldBased`—Criterion based on object fields.</li><li>`GeoLocation`—Criterion based on location.</li><li>`Permission`—Criterion based on standard or custom permissions.</li><li>`Profile`—Criterion based on profile.</li></ul>|48.0|

**See Also**  


-   [ConnectApi.Audience](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-audience.md)

