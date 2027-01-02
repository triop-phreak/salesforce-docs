---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 044983ac2ccb2f4223bbc9df60738fc8e5fa6a2009a652a188c79853203d0112
title: ConnectApi.SortRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-sort-rule-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-sort-rule-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7fa8f7ca3531bf39199fd7da3c0936e45fade80acd6490bd6f422f92dcc1e5d
products:
  - Salesforce Platform
---

# ConnectApi.SortRule

Sort rule.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`direction`|[`ConnectApi.​CommerceSearch​SortRuleDirection`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommercesearchsortruledirection)|Direction of the sort rule. Values are:<ul><li>`Ascending`—Sorts in ascending alphanumeric order (A–Z, 0–9).</li><li>`Default`—When no direction is defined, sorts by relevance.</li><li>`Descending`—Sorts in descending alphanumeric order (Z–A, 9–0).</li></ul>|52.0|
|`label`|String|Label of the sort rule.|52.0|
|`labelSuffix`|[`ConnectApi.ConnectCommerceSearchSortRuleLabelSuffix`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapiconnectcommercesearchsortrulelabelsuffix)|Label suffix of the sort rule.Values are:<ul><li>`Ascen`—Label suffix for 'Asc'</li><li>`Ascending`—Label suffix for 'Ascending'</li><li>`Az`—Label suffix for 'A-Z'</li><li>`Descen`—Label suffix for 'Desc'</li><li>`Descending`—Label suffix for 'Descending'</li><li>`FewMany`—Label suffix for 'Few-Many'</li><li>`HeavyLight`—Label suffix for 'Heavy-Light'</li><li>`HighLow`—Label suffix for 'High-Low'</li><li>`HighestLowest`—Label suffix for 'Highest-Lowest'</li><li>`LightHeavy`—Label suffix for 'Light-Heavy'</li><li>`LowHigh`—Label suffix for 'Low-High'</li><li>`LowestHighest`—Label suffix for 'Lowest-Highest'</li><li>`ManyFew`—Label suffix for 'Many-Few'</li><li>`NewOld`—Label suffix for 'New-Old'</li><li>`Newest`—Label suffix for 'Newest'</li><li>`NewestOldest`—Label suffix for 'Newest-Oldest'</li><li>`NineZero`—Label suffix for '9-0'</li><li>`OldNew`—Label suffix for 'Old-New'</li><li>`Oldest`—Label suffix for 'Oldest'</li><li>`OldestNewest`—Label suffix for 'Oldest-Newest'</li><li>`PriceDecreasing`—Label suffix for '$$-$'</li><li>`PriceIncreasing`—Label suffix for '$-$$'</li><li>`ThickThin`—Label suffix for 'Thick-Thin'</li><li>`ThinThick`—Label suffix for 'Thin-Thick'</li><li>`Za`—Label suffix for 'Z-A'</li><li>`ZeroNine`—Label suffix for '0-9'</li></ul>|54.0|
|`nameOrId`|String|Name of the sort rule field or, if the sort rule is based on a custom field, ID.|52.0|
|`sortOrder`|Integer|Sort order for the rule. A lower number has higher precedence. The first sort option is called when no other option is selected.|54.0|
|`sortRuleId`|String|ID of the sort rule.|52.0|
|`type`|[`ConnectApi.​CommerceSearch​SortRuleType`](https://developer.salesforce.com/docs/platform/apex-ref/references/connectapi-enums.md#connectapicommercesearchsortruletype)|Type of sort rule. Values are:<ul><li>`ProductAttributeBased`—Sorts by product attribute fields.</li><li>`ProductBased`—Sorts by product field data.</li><li>`Relevancy`—Sorts by product and catalog term frequency.</li><li>`SortByPricebook`—Sorts by product prices defined in the specified pricebook (version 55.0 and later).</li></ul>|52.0|

**See Also**  


-   [ConnectApi.SortRulesCollection](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-sort-rules-collection-output.md)

