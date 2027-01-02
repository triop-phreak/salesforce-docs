---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e083bd08dd784c9f507dd18b84df9d1aaedcf71d272e0583820808fcecf8cf6a
title: Unified Object Search Field Criteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/criteria-based-search-filter/business-apis/requests/connect-requests-unified-object-search-field-criteria.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-unified-object-search-field-criteria.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9538b79dbcc1bd78fc1264414f7b04995d61ffd745160089599d5c8a93b51ced
products:
  - Industry Solutions
---

# Unified Object Search Field Criteria

Input representation to search the unified object search field criteria.

## Properties

| Name                           | Type     | Description                                                                                                                                                                                                                                                                 | Required or Optional | Available Version |
| ------------------------------ | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `searchCriteriaFieldName`      | String   | Name of the field by which the user wants to sort search results.                                                                                                                                                                                                           | Required             | 58.0              |
| `searchCriteriaFieldOperator`  | String   | Comparison type for the search values. Possible values are:<ul><li>`Equals`</li><li>`GreaterThan`</li><li>`GreaterThanOrEqual`</li><li>`In`</li><li>`LessThan`</li><li>`LessThanOrEqual`</li><li>`StartsWith`</li><li>`NotEquals`</li><li>`NotIn`</li><li>`Range`</li></ul> | Required             | 58.0              |
| `searchCriteriaFieldType`      | String   | Search category. Possible values are:<ul><li>`Distance`</li><li>`Number`</li><li>`Text`</li></ul>                                                                                                                                                                           | Required             | 58.0              |
| `searchFieldCriteriaValueList` | Object[] | List of field values for a specific search criteria field based on which search results are filtered.                                                                                                                                                                       | Optional             | 58.0              |
