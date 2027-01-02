---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85dbc525ca94d380c829dfa1ad1190ea13d28cad8e564cccec1712c196b3ad1a
title: Loyalty Program Process Rule Condition Filter Criteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-loyalty-program-process-rule-condition-filter-criteria.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-loyalty-program-process-rule-condition-filter-criteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8b3360aff6ec814e6928195aa8d29ffb85e3576587076b30c84ee840c643353
products:
  - Loyalty Management
---

# Loyalty Program Process Rule Condition Filter Criteria

Output representation of the loyalty program process rule condition filter criteria.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`filterCriteria​Result`|Boolean|Indicates whether the transaction journal meets this filter criteria (`true`) or not (`false`).|Small, 55.0|55.0|
|`operator`|String|The operator of a condition filter criteria.|Small, 55.0|55.0|
|`sequence`|Integer|The sequence number of the criteria in a rule condition.|Small, 55.0|55.0|
|`sourceFieldName`|[Expression](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-expression.md)|The source field of a condition or action.|Small, 55.0|55.0|
|`value`|[Expression](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-expression.md)|The value of an expression.|Small, 55.0|55.0|
|`valueType`|String|The type of value that is specified for a condition or an action parameter. Possible values are `FixedValue`, `Formula`, `Lookup`, or `Parameter`.|Small, 55.0|55.0|

Possible values are:

-   `Contains`
-   `DoesNotContain`
-   `Equals`
-   `GreaterThan`
-   `GreaterThanOrEquals`
-   `IsNOtNull`
-   `IsNull`
-   `LessThan`
-   `LessThanOrEquals`
-   `NotEquals`

