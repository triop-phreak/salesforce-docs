---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9203f2b19bb42f5ab0b672f9a8c68e3e6e6bd8e284dd528893156c61232e7cc8
title: Decision Table Source Criteria Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/requests/connect-requests-decision-table-source-criteria-input.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-requests-decision-table-source-criteria-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4d01298d719760062c9c2b9e749c61af85738af66cdd0f0f138f3cf0bbc9d875
products:
  - Industry Solutions
---

# Decision Table Source Criteria Input

Input representation of source criteria for the decision table.

## Properties

| Name              | Type    | Description                                                                                                                                                                                                                                                                              | Required or Optional | Available Version |
| ----------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------- | ----------------- |
| `operator`        | String  | Operator used in the filter criteria. Possible values are:<ul><li>`Contains`</li><li>`DoesNotContain`</li><li>`Equals`</li><li>`GreaterThan`</li><li>`GreaterThanOrEqual`</li><li>`IsNotNull`</li><li>`IsNull`</li><li>`LessThan`</li><li>`LessThanOrEqual`</li><li>`NotEqual`</li></ul> | Required             | 58.0              |
| `sequenceNumber`  | Integer | Sequence number of the filter criteria in the associated decision table source condition.                                                                                                                                                                                                | Optional             | 58.0              |
| `sourceFieldName` | String  | Name of the field in the filter criteria.                                                                                                                                                                                                                                                | Required             | 58.0              |
| `value`           | String  | Expected value of the field.                                                                                                                                                                                                                                                             | Optional             | 58.0              |
| `valueType`       | String  | Type of a filter value. Possible values are:<ul><li>`Formula`</li><li>`Literal`</li><li>`Lookup`</li><li>`Parameter`</li><li>`PickList`</li></ul>                                                                                                                                        | Required             | 58.0              |
