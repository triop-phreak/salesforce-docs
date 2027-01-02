---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7b0476ca060099d6e3cdcccb6a0134e4a12c68527fdb1e8a1278edaf4be8fa16
title: Expression Set Condition Criteria
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-expression-set-condition-criteria-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-expression-set-condition-criteria-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 365af10f373a026ee621ce3484d248e627378a4b26d4c55cda2015a9d3a381e5
products:
  - Industry Solutions
---

# Expression Set Condition Criteria

Output representation of a condition criteria in an expression set.

| Property Name       | Type    | Description                                                                                                                                                                                                                                                                                            | Filter Group and Version | Available Version |
| ------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `operator`          | String  | Condition operator of the expression set.<br>Valid values are:<br><ul><li>`Contains`</li><li>`DoesNotContain`</li><li>`Equals`</li><li>`GreaterThan​OrEquals`</li><li>`GreaterThan`</li><li>`IsNotNull`</li><li>`IsNull`</li><li>`LessThan`</li><li>`LessThan​OrEquals`</li><li>`NotEqualTo`</li></ul> | Small, 58.0              | 58.0              |
| `sequence​Number`   | Integer | Sequence number of the condition in the advanced condition.                                                                                                                                                                                                                                            | Small, 58.0              | 58.0              |
| `source​Field​Name` | String  | Expression set version variable associated with the condition criteria.                                                                                                                                                                                                                                | Small, 58.0              | 58.0              |
| `value`             | String  | Value specified in the right-hand side of the condition.                                                                                                                                                                                                                                               | Small, 58.0              | 58.0              |
| `value​Type`        | String  | Criteria value type of the expression set.<br>Valid values are:<br><ul><li>`Formula`</li><li>`Literal`</li><li>`Parameter`</li></ul>                                                                                                                                                                   | Small, 58.0              | 58.0              |
