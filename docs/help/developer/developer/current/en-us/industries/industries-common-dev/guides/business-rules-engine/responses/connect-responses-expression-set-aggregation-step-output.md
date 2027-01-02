---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 83cdd526657fdd2cfad973a3c1339a3dd646641e7580ffe24a76de437f324d0f
title: Expression Set Aggregation Step
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/business-rules-engine/responses/connect-responses-expression-set-aggregation-step-output.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-expression-set-aggregation-step-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba7dfdd82be6d5a2340e6f6993b71e7f59627eeb2bda9eb3944c111012ea5264
products:
  - Industry Solutions
---

# Expression Set Aggregation Step

Output representation of the expression set aggregation step.

| Property Name          | Type   | Description                                                                                                                           | Filter Group and Version | Available Version |
| ---------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `aggergated​Parameter` | String | Expression set version variable that’s present on the right side of the aggregation step.                                             | Small, 58.0              | 58.0              |
| `aggregate​Function`   | String | Aggregation function of the expression set.<br>Valid values are:<br><ul><li>`Avg`</li><li>`Max`</li><li>`Min`</li><li>`Sum`</li></ul> | Small, 58.0              | 58.0              |
| `expression`           | String | Expression that’s present on the left side of the aggregation step.                                                                   | Small, 58.0              | 58.0              |
