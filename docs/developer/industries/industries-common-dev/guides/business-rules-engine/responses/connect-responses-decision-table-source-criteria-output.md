---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b75836a276ba97de1d88c5a4c7ddcb22b648cc4ac7f870f51e1aaaf921e7cf05
title: Decision Table Source Criteria Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-decision-table-source-criteria-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-decision-table-source-criteria-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 17a4b8084bdcedcd0d25b98bf3264f9ad90538fecec93ccd1ab59c39a0288f3c
products:
  - Industry Solutions
---

# Decision Table Source Criteria Output

Output representation of the decision table source criteria.

| Property Name     | Type    | Description                                                                                                                                                                                                                                                                              | Filter Group and Version | Available Version |
| ----------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `operator`        | String  | Operator used in the filter criteria. Possible values are:<ul><li>`Contains`</li><li>`DoesNotContain`</li><li>`Equals`</li><li>`GreaterThan`</li><li>`GreaterThanOrEqual`</li><li>`IsNotNull`</li><li>`IsNull`</li><li>`LessThan`</li><li>`LessThanOrEqual`</li><li>`NotEqual`</li></ul> | Small, 58.0              | 58.0              |
| `sequenceNumber`  | Integer | Sequence number of the filter criteria in the associated decision table source condition.                                                                                                                                                                                                | Small, 58.0              | 58.0              |
| `sourceFieldName` | String  | Name of the field in the filter criteria.                                                                                                                                                                                                                                                | Small, 58.0              | 58.0              |
| `value`           | String  | Expected value of the field.                                                                                                                                                                                                                                                             | Small, 58.0              | 58.0              |
| `valueType`       | String  | Type of filter value. Possible values are:<ul><li>`Formula`</li><li>`Literal`</li><li>`Lookup`</li><li>`Parameter`</li><li>`PickList`</li></ul>                                                                                                                                          | Small, 58.0              | 58.0              |
