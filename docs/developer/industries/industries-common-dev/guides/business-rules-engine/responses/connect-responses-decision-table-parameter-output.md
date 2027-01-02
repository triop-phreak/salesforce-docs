---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aab0846d6820880f0ec08c38d343e8e8fc8eac5e0cce39f57e58952fb484468e
title: Decision Table Parameter Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-decision-table-parameter-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-table-parameter-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8587a82d8938cbd9d0bcbef721da9763decbb614ae1f8b33f6fce9cba38c5eb8
products:
  - Industry Solutions
---

# Decision Table Parameter Output

Output representation of a decision table parameter.

| Property Name    | Type    | Description                                                                                                                                                                                                                                                                                | Filter Group and Version | Available Version |
| ---------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `columnMapping`  | String  | Source object path for mapping to the column of an entity.                                                                                                                                                                                                                                 | Small, 58.0              | 58.0              |
| `dataType`       | String  | Data type of the field used. Possible values are:<ul><li>`Boolean`</li><li>`Currency`</li><li>`Date`</li><li>`Number`</li><li>`Percent`</li><li>`String`</li></ul>                                                                                                                         | Small, 58.0              | 58.0              |
| `decimalScale`   | Integer | Precision of the field used.                                                                                                                                                                                                                                                               | Small, 58.0              | 58.0              |
| `domainEntity`   | String  | Entity domain the field is mapped to.                                                                                                                                                                                                                                                      | Small, 58.0              | 58.0              |
| `fieldName`      | String  | Name of the field to be used in the decision table.                                                                                                                                                                                                                                        | Small, 58.0              | 58.0              |
| `isGroupByField` | Boolean | Indicates whether the field is used to group the business rules of the decision table (`true`) or not (`false`).                                                                                                                                                                           | Small, 58.0              | 58.0              |
| `isPriority`     | Boolean | Indicates whether it is a priority field (`true`) or not (`false`).                                                                                                                                                                                                                        | Small, 58.0              | 58.0              |
| `maxlength`      | Integer | Maximum length of the field used.                                                                                                                                                                                                                                                          | Small, 58.0              | 58.0              |
| `operator`       | String  | Valid operators for a field based on its usage. Possible values are:<ul><li>`Between`</li><li>`DoesNotExistIn`</li><li>`Equals`</li><li>`ExistsIn`</li><li>`GreaterOrEqual`</li><li>`GreaterThan`</li><li>`LessOrEqual`</li><li>`LessThan`</li><li>`Matches`</li><li>`NotEquals`</li></ul> | Small, 58.0              | 58.0              |
| `sequence`       | Integer | Sequence in which input fields are processed.                                                                                                                                                                                                                                              | Small, 58.0              | 58.0              |
| `sortType`       | String  | Type of sorting done on the rows of a decision table. Possible values are:<ul><li>`AscNullFirst`</li><li>`AscNullLast`</li><li>`DescNullFirst`</li><li>`DescNullLast`</li><li>`None`</li></ul>                                                                                             | Small, 58.0              | 58.0              |
| `usage`          | String  | Usage type for a field. Possible values are:<ul><li>`Input`</li><li>`Output`</li></ul>                                                                                                                                                                                                     | Small, 58.0              | 58.0              |
