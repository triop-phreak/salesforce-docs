---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fe0a1daf702aa2da4623e64c91f81c70a977914dc86c56b5824c63dabb32534f
title: Expression Set Lookup Table Step
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-expression-set-lookup-table-step-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-expression-set-lookup-table-step-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 22a80f5c565886bada7c2a2aeed0b3d2b18d350b30c0ce14faa16b094eb47281
products:
  - Industry Solutions
---

# Expression Set Lookup Table Step

Output representation of a lookup table step in an expression set.

| Property Name       | Type   | Description                                                                                                                 | Filter Group and Version | Available Version |
| ------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `lookup​Table​Name` | String | Decision matrix or decision table name that’s used in the lookup table step.                                                | Small, 58.0              | 58.0              |
| `type`              | String | Lookup table type of the expression set.<br>Valid values are:<br><ul><li>`DecisionMatrix`</li><li>`DecisionTable`</li></ul> | Small, 58.0              | 58.0              |
